// Local website server and admin. Runs on this computer only.
import { createServer } from "node:http";
import { readFile, writeFile, rename, rm, cp, copyFile, mkdir, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.ADMIN_PORT || 4180);
const HOSTS = [`127.0.0.1:${PORT}`, `localhost:${PORT}`];

// All file access sits here; a hosted version only needs to replace this object.
const store = {
  data: path.join(root, "src/data/products.json"),
  img: path.join(root, "public/img"),
  async list() { return JSON.parse(await readFile(this.data, "utf8")); },
  async save(list) { await writeFile(this.data + ".tmp", JSON.stringify(list, null, 2) + "\n"); await rename(this.data + ".tmp", this.data); },
  async addImage(name, bytes) { await writeFile(path.join(this.img, name), bytes); },
  // Only photos uploaded here (p-...) are deleted; site pictures are never touched.
  async removeUnused(files, list) {
    const used = new Set(list.flatMap((p) => p.images));
    for (const f of files) if (/^p-[a-f0-9]+\.(webp|jpg)$/.test(f) && !used.has(f)) await rm(path.join(this.img, f), { force: true });
  },
};

const fail = (message) => Object.assign(new Error(message), { status: 400 });
const text = (v, label) => { const s = String(v ?? "").trim(); if (!s || s.length > 120) throw fail(`${label} is required (up to 120 characters).`); return s; };
const number = (v, label, max) => { const n = Number(v); if (!Number.isInteger(n) || n <= 0 || n > max) throw fail(`${label} must be a whole number above 0.`); return n; };
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function decode(url) {
  const m = /^data:image\/(webp|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(url);
  if (!m) throw fail("A photo could not be read.");
  const bytes = Buffer.from(m[2], "base64");
  const ok = m[1] === "webp" ? bytes.subarray(8, 12).toString() === "WEBP" : bytes[0] === 0xff && bytes[1] === 0xd8;
  if (!ok || bytes.length > 3_000_000) throw fail("Photos must be WebP or JPEG, under 3 MB after resizing.");
  return { bytes, ext: m[1] === "webp" ? "webp" : "jpg" };
}

const finishes = (list) => {
  const out = (list ?? []).slice(0, 6).map((f) => ({ name: String(f.name ?? "").trim().slice(0, 30), hex: String(f.hex ?? "") }));
  if (out.some((f) => !f.name || !/^#[0-9a-f]{6}$/i.test(f.hex))) throw fail("Give every colour a name.");
  if (new Set(out.map((f) => f.name.toLowerCase())).size !== out.length) throw fail("Colour names must be different.");
  return out;
};

async function saveProduct(body) {
  const list = await store.list();
  const old = body.original ? list.find((p) => p.sku === body.original) : null;
  if (body.original && !old) throw fail("That chair no longer exists. Reload the page.");
  const sku = text(body.sku, "Product code").toUpperCase();
  if (list.some((p) => p !== old && p.sku === sku)) throw fail(`Product code ${sku} is already used.`);
  const name = text(body.name, "Name");
  if (!(await categories()).some((c) => c.id === body.category)) throw fail("Choose a category.");
  if (!Array.isArray(body.images) || !body.images.length || body.images.length > 8) throw fail("Add 1 to 8 photos.");

  // Existing photos arrive as file names, new ones as data URLs.
  const fresh = [];
  const images = body.images.map((item) => {
    if (old?.images.includes(item)) return item;
    const { bytes, ext } = decode(String(item));
    const file = `p-${randomBytes(6).toString("hex")}.${ext}`;
    fresh.push([file, bytes]);
    return file;
  });

  // The web address is set once, so renaming never breaks a Google link.
  let slug = old?.slug;
  if (!slug) { const base = slugify(name) || slugify(sku); slug = base; for (let i = 2; list.some((p) => p.slug === slug); i++) slug = `${base}-${i}`; }

  const product = {
    sku, slug, name, category: body.category,
    price: number(body.price, "Price", 10_000_000),
    material: text(body.material, "Material"), size: text(body.size, "Size"),
    maxWeightKg: number(body.maxWeightKg, "Weight limit", 1000), hours: number(body.hours, "Sitting hours", 24),
    lead: text(body.lead, "Delivery time"),
    // Shown crossed out, with the percentage off. Must be higher than the price.
    oldPrice: Number(body.oldPrice) > Number(body.price) ? number(body.oldPrice, "Old price", 10_000_000) : 0,
    badge: ["Sale", "New", "Best seller"].includes(body.badge) ? body.badge : "",
    // One "Part: description" per line, shown on the chair's page.
    details: String(body.details ?? "").split("\n").map((s) => s.trim().slice(0, 200)).filter((s) => s.includes(":")).slice(0, 12),
    features: String(body.features ?? "").split(",").map((s) => s.trim()).filter(Boolean).slice(0, 12),
    finishes: finishes(body.finishes),
    images, sample: Boolean(body.sample),
    description: String(body.description ?? "").trim().slice(0, 1000),
  };
  if (body.oldPrice && !product.oldPrice) throw fail("The old price must be higher than the price, or leave it empty.");
  for (const [file, bytes] of fresh) await store.addImage(file, bytes);
  const next = old ? list.map((p) => (p === old ? product : p)) : [...list, product];
  await store.save(next);
  if (old) await store.removeUnused(old.images, next);
  if (old && old.sku !== sku) await saveReviews((await reviews()).map((r) => (r.sku === old.sku ? { ...r, sku } : r)));
}

async function deleteProduct(sku) {
  const list = await store.list();
  const gone = list.find((p) => p.sku === sku);
  if (!gone) throw fail("That chair no longer exists.");
  if (list.length === 1) throw fail("The site needs at least one chair.");
  const next = list.filter((p) => p !== gone);
  await store.save(next);
  await store.removeUnused(gone.images, next);
}

const reviewFile = path.join(root, "src/data/reviews.json");
const reviews = async () => JSON.parse(await readFile(reviewFile, "utf8"));
const saveReviews = async (list) => { await writeFile(reviewFile + ".tmp", JSON.stringify(list, null, 2) + "\n"); await rename(reviewFile + ".tmp", reviewFile); };
async function addReview(b) {
  if (!(await store.list()).some((p) => p.sku === b.sku)) throw fail("Choose a chair.");
  const body = String(b.text ?? "").trim();
  if (!body || body.length > 500) throw fail("Review text is required (up to 500 characters).");
  await saveReviews([...(await reviews()), { id: randomBytes(6).toString("hex"), name: text(b.name, "Customer name"), city: String(b.city ?? "").trim().slice(0, 60), sku: b.sku, rating: number(b.rating, "Rating", 5), text: body }]);
}

const categoryFile = path.join(root, "src/data/categories.json");
const categories = async () => JSON.parse(await readFile(categoryFile, "utf8"));
const saveCategories = async (list) => { await writeFile(categoryFile + ".tmp", JSON.stringify(list, null, 2) + "\n"); await rename(categoryFile + ".tmp", categoryFile); };
async function saveCategory(b) {
  const list = await categories();
  const old = b.id ? list.find((c) => c.id === b.id) : null;
  if (b.id && !old) throw fail("That category no longer exists.");
  const name = text(String(b.name ?? "").replace(/\s*\bchairs?\s*$/i, ""), "Category name");
  const intro = text(b.intro, "Category description");
  if (list.some((c) => c !== old && c.name.toLowerCase() === name.toLowerCase())) throw fail("That category already exists.");
  // The web address is set once, so renaming never breaks a Google link.
  const id = old?.id ?? slugify(name);
  if (!id || list.some((c) => c !== old && c.id === id)) throw fail("Use a different category name, written in English letters.");
  const title = old && old.name === name ? old.title : `${name} Chair Prices in Pakistan`;
  const entry = { id, name, title, intro };
  await saveCategories(old ? list.map((c) => (c === old ? entry : c)) : [...list, entry]);
}
async function deleteCategory(id) {
  const used = (await store.list()).filter((p) => p.category === id).length;
  if (used) throw fail(`Move or delete the ${used} chair(s) in this category first.`);
  const list = await categories();
  if (list.length === 1) throw fail("The site needs at least one category.");
  await saveCategories(list.filter((c) => c.id !== id));
}

let publishing = false;
async function publish() {
  if (publishing) throw fail("Already publishing.");
  publishing = true;
  const out = path.join(root, "out"), backup = path.join(root, ".out-last-good");
  try {
    if (existsSync(out)) { await rm(backup, { recursive: true, force: true }); await cp(out, backup, { recursive: true }); }
    const { code, log } = await new Promise((done) => {
      const child = spawn("npm", ["run", "build"], { cwd: root, shell: process.platform === "win32", env: { ...process.env, FORCE_COLOR: "0", NO_COLOR: "1" } });
      let log = "";
      child.stdout.on("data", (d) => (log += d));
      child.stderr.on("data", (d) => (log += d));
      child.on("close", (code) => done({ code, log }));
    });
    if (code !== 0) {
      if (existsSync(backup)) { await rm(out, { recursive: true, force: true }); await cp(backup, out, { recursive: true }); }
      throw fail("Publish failed, the previous site is still in place.\n" + log.slice(-1500));
    }
  } finally {
    publishing = false;
  }
}

const send = (res, status, body, type = "application/json") => {
  res.writeHead(status, { "content-type": type, "x-content-type-options": "nosniff", "x-frame-options": "DENY", "cache-control": "no-store" });
  res.end(type === "application/json" ? JSON.stringify(body) : body);
};

// Customer data stays in .data (never in src, public or out).
const privateDir = path.join(root, ".data");
const readPrivate = async (name) => { try { return JSON.parse(await readFile(path.join(privateDir, name), "utf8")); } catch (e) { if (e.code === "ENOENT") return []; throw e; } };
let queue = Promise.resolve();
const change = (name, fn) => {
  const run = queue.then(async () => {
    await mkdir(privateDir, { recursive: true, mode: 0o700 });
    const list = await readPrivate(name);
    const next = fn(list);
    const file = path.join(privateDir, name);
    await writeFile(file + ".tmp", JSON.stringify(next, null, 2) + "\n", { mode: 0o600 });
    await rename(file + ".tmp", file);
    return next;
  });
  queue = run.catch(() => {});
  return run;
};

const clean = (v, label, max) => { const s = String(v ?? "").trim(); if (!s || s.length > max) throw fail(`${label} is required.`); return s; };
const STATUSES = ["New", "Confirmed", "In production", "Dispatched", "Delivered", "Cancelled"];

// Prices and totals come from the product list, never from the browser.
async function placeOrder(b) {
  const products = await store.list();
  if (!Array.isArray(b.items) || !b.items.length || b.items.length > 30) throw fail("Your cart is empty.");
  const items = b.items.map((i) => {
    const p = products.find((x) => x.sku === i.sku);
    if (!p) throw fail("A chair in your cart is no longer available. Please update the cart.");
    const colour = p.finishes.find((f) => f.name === i.colour)?.name ?? "";
    if (p.finishes.length && !colour) throw fail(`Choose a colour for ${p.name}.`);
    if (!Number.isInteger(i.qty) || i.qty < 1 || i.qty > 99) throw fail("Quantity must be between 1 and 99.");
    return { sku: p.sku, name: p.name, colour, qty: i.qty, price: p.price };
  });
  const phone = String(b.phone ?? "").replace(/[\s()-]/g, "");
  if (!/^(\+92|0092|92|0)3\d{9}$/.test(phone)) throw fail("Enter a Pakistani mobile number, for example 0300 1234567.");
  const order = {
    number: `CF-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${randomBytes(2).toString("hex").toUpperCase()}`,
    date: new Date().toISOString(), status: "New", items,
    total: items.reduce((s, i) => s + i.qty * i.price, 0),
    delivery: 0, paid: false, note: "", history: [{ status: "New", date: new Date().toISOString() }],
    name: clean(b.name, "Name", 80), phone, address: clean(b.address, "Address", 300), city: clean(b.city, "City", 60),
    notes: String(b.notes ?? "").trim().slice(0, 300),
    payment: b.payment === "Bank transfer" ? "Bank transfer" : "Cash on delivery",
  };
  await change("orders.json", (list) => [order, ...list]);
  return { number: order.number, total: order.total };
}

// Processing steps done in the admin.
async function updateOrder(b) {
  await change("orders.json", (list) => {
    const old = list.find((o) => o.number === b.number);
    if (!old) throw fail("That order no longer exists.");
    const next = { ...old };
    if (b.status !== undefined) {
      if (!STATUSES.includes(b.status)) throw fail("Unknown status.");
      if (b.status !== old.status) next.history = [...(old.history ?? []), { status: b.status, date: new Date().toISOString() }];
      next.status = b.status;
    }
    if (b.delivery !== undefined) {
      const n = Number(b.delivery);
      if (!Number.isInteger(n) || n < 0 || n > 1_000_000) throw fail("Delivery charge must be a whole number.");
      next.delivery = n;
    }
    if (b.paid !== undefined) next.paid = Boolean(b.paid);
    if (b.note !== undefined) next.note = String(b.note).trim().slice(0, 500);
    return list.map((o) => (o === old ? next : o));
  });
}

async function submitReview(b) {
  if (!(await store.list()).some((p) => p.sku === b.sku)) throw fail("Choose a chair.");
  const rating = number(b.rating, "Rating", 5);
  const review = { id: randomBytes(6).toString("hex"), name: clean(b.name, "Name", 60), city: String(b.city ?? "").trim().slice(0, 60), sku: b.sku, rating, text: clean(b.text, "Review", 500) };
  const sent = b.photos ?? [];
  if (!Array.isArray(sent) || sent.length > 3) throw fail("You can add up to 3 photos.");
  // Photos stay private until the review is approved.
  const files = sent.map((url) => { const { bytes, ext } = decode(String(url)); return [`r-${randomBytes(8).toString("hex")}.${ext}`, bytes]; });
  if (files.length) review.photos = files.map(([name]) => name);
  if ((await readPrivate("pending-reviews.json")).length >= 200) throw fail("Please try again later.");
  await mkdir(path.join(privateDir, "photos"), { recursive: true, mode: 0o700 });
  for (const [name, bytes] of files) await writeFile(path.join(privateDir, "photos", name), bytes, { mode: 0o600 });
  await change("pending-reviews.json", (list) => [review, ...list]);
}

async function approveReview(id) {
  const review = (await readPrivate("pending-reviews.json")).find((r) => r.id === id);
  if (!review) throw fail("That review is no longer waiting.");
  for (const f of review.photos ?? []) await copyFile(path.join(privateDir, "photos", f), path.join(store.img, f));
  await saveReviews([...(await reviews()).filter((r) => r.id !== id), review]);
  await publish();
  await change("pending-reviews.json", (list) => list.filter((r) => r.id !== id));
  await dropPrivatePhotos(review);
}

const dropPrivatePhotos = async (review) => { for (const f of review?.photos ?? []) await rm(path.join(privateDir, "photos", f), { force: true }); };
async function rejectReview(id) {
  const review = (await readPrivate("pending-reviews.json")).find((r) => r.id === id);
  await change("pending-reviews.json", (list) => list.filter((r) => r.id !== id));
  await dropPrivatePhotos(review);
}
async function deleteReview(id) {
  const list = await reviews();
  await saveReviews(list.filter((r) => r.id !== id));
  for (const f of list.find((r) => r.id === id)?.photos ?? []) await rm(path.join(store.img, f), { force: true });
}

async function readBody(req, max) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) { size += chunk.length; if (size > max) throw fail("That is too large to send."); chunks.push(chunk); }
  try { return JSON.parse(Buffer.concat(chunks).toString() || "{}"); } catch { throw fail("Bad request."); }
}
const sameOrigin = (req) => req.headers.origin === `http://${req.headers.host}` && req.headers["content-type"]?.startsWith("application/json");

// The website itself, plus the orders and reviews visitors send.
const SHOP_PORT = Number(process.env.SHOP_PORT || 4173);
const TYPES = { html: "text/html; charset=utf-8", js: "text/javascript", css: "text/css", json: "application/json", webp: "image/webp", png: "image/png", jpg: "image/jpeg", svg: "image/svg+xml", woff2: "font/woff2", txt: "text/plain; charset=utf-8", xml: "application/xml", ico: "image/x-icon" };
createServer(async (req, res) => {
  try {
    if (![`127.0.0.1:${SHOP_PORT}`, `localhost:${SHOP_PORT}`].includes(req.headers.host)) return send(res, 403, { error: "Forbidden" });
    const url = new URL(req.url, "http://local");
    if (req.method === "POST") {
      if (!sameOrigin(req)) return send(res, 403, { error: "Forbidden" });
      if (url.pathname === "/api/orders") return send(res, 200, await placeOrder(await readBody(req, 20_000)));
      if (url.pathname === "/api/reviews") { await submitReview(await readBody(req, 4_000_000)); return send(res, 200, { ok: true }); }
      return send(res, 404, { error: "Not found" });
    }
    const out = path.join(root, "out");
    let file = path.join(out, path.normalize(decodeURIComponent(url.pathname)));
    if (file !== out && !file.startsWith(out + path.sep)) return send(res, 404, { error: "Not found" });
    let status = 200;
    let info = await stat(file).catch(() => null);
    if (info?.isDirectory()) {
      if (!url.pathname.endsWith("/")) { res.writeHead(301, { location: url.pathname + "/" + url.search }); return res.end(); }
      file = path.join(file, "index.html");
      info = await stat(file).catch(() => null);
    }
    if (!info) { status = 404; file = path.join(out, "404.html"); }
    const gzip = /\bgzip\b/.test(req.headers["accept-encoding"] ?? "") && /\.(html|js|css|json|svg|txt|xml)$/.test(file);
    const body = await readFile(file);
    res.writeHead(status, { "content-type": TYPES[path.extname(file).slice(1)] ?? "application/octet-stream", "x-content-type-options": "nosniff", "cache-control": url.pathname.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "no-cache", ...(gzip && { "content-encoding": "gzip" }) });
    res.end(gzip ? gzipSync(body) : body);
  } catch (e) {
    send(res, e.status || 500, { error: e.status ? e.message : "Something went wrong." });
  }
}).listen(SHOP_PORT, "127.0.0.1", () => console.log(`Comfura website: http://localhost:${SHOP_PORT}`));

createServer(async (req, res) => {
  try {
    if (!HOSTS.includes(req.headers.host)) return send(res, 403, { error: "Forbidden" });
    const url = new URL(req.url, "http://local");
    if (req.method === "GET") {
      if (url.pathname === "/") return send(res, 200, await readFile(path.join(root, "admin/index.html")), "text/html; charset=utf-8");
      if (url.pathname === "/font.woff2") return send(res, 200, await readFile(path.join(root, "admin/font.woff2")), "font/woff2");
      if (url.pathname === "/api/products") return send(res, 200, await store.list());
      if (url.pathname === "/api/reviews") return send(res, 200, await reviews());
      if (url.pathname === "/api/categories") return send(res, 200, await categories());
      if (url.pathname === "/api/orders") return send(res, 200, await readPrivate("orders.json"));
      if (url.pathname === "/api/pending-reviews") return send(res, 200, await readPrivate("pending-reviews.json"));
      const shot = /^\/review-photo\/(r-[a-f0-9]+\.(webp|jpg))$/.exec(url.pathname);
      if (shot && existsSync(path.join(privateDir, "photos", shot[1]))) return send(res, 200, await readFile(path.join(privateDir, "photos", shot[1])), shot[2] === "jpg" ? "image/jpeg" : "image/webp");
      const img = /^\/img\/([a-z0-9-]+\.(webp|jpg))$/.exec(url.pathname);
      if (img && existsSync(path.join(store.img, img[1]))) return send(res, 200, await readFile(path.join(store.img, img[1])), img[2] === "jpg" ? "image/jpeg" : "image/webp");
      return send(res, 404, { error: "Not found" });
    }
    // Only this admin page may change data.
    if (req.method !== "POST" || req.headers.origin !== `http://${req.headers.host}` || !req.headers["content-type"]?.startsWith("application/json")) return send(res, 403, { error: "Forbidden" });
    const body = await readBody(req, 30_000_000);
    if (url.pathname === "/api/save") await saveProduct(body);
    else if (url.pathname === "/api/delete") await deleteProduct(body.sku);
    else if (url.pathname === "/api/review-add") await addReview(body);
    else if (url.pathname === "/api/review-delete") await deleteReview(body.id);
    else if (url.pathname === "/api/category-save") await saveCategory(body);
    else if (url.pathname === "/api/category-delete") await deleteCategory(body.id);
    else if (url.pathname === "/api/order-update") await updateOrder(body);
    else if (url.pathname === "/api/review-approve") await approveReview(body.id);
    else if (url.pathname === "/api/review-reject") await rejectReview(body.id);
    else if (url.pathname === "/api/publish") await publish();
    else return send(res, 404, { error: "Not found" });
    send(res, 200, { ok: true });
  } catch (e) {
    send(res, e.status || 500, { error: e.message });
  }
}).listen(PORT, "127.0.0.1", () => console.log(`Comfura admin: http://localhost:${PORT}`));
