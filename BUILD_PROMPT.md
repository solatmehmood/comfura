# Comfura website build prompt

**Role:** Senior e-commerce full-stack engineer (SEO, speed, mobile UX).

**Task:** In a new `web/` folder, build a fast, SEO-ready site for **Comfura**, a Pakistani chair brand. Reuse the design in `site/index.html`. Follow `Chairish Project Spec.md` (old brand name); this prompt wins on conflicts.

**Data:** use dummy products, prices, contacts and locally stored placeholder images for now. Mark them as samples and keep them easy to replace.

**Business:** 10–15 chairs, made to order, no stock. Cart and checkout (cash on delivery or bank transfer, no online payment), plus WhatsApp ordering. Orders are processed in the admin. Prices like `Rs. 25,000`. Categories: Ergonomic/Mesh, Executive, Staff, Visitor.

**Tech:** Next.js App Router, strict TypeScript, Tailwind, static export (Cloudflare Pages now, DigitalOcean later). No database: products, categories and reviews are JSON in `src/data`, edited with a local admin (`npm run admin`) and read through `lib/products.ts`; one config file for contacts and site URL.

**Pages:** `/`, `/shop`, `/shop/[category]`, `/product/[slug]`, `/bulk-orders` (quote builder for offices, schools and others), `/about`, `/contact`, 404.

**Features:** search, filters, "which chair suits me" guide, bulk quote, WhatsApp button pre-filled with name, code and price. Each chair shows price, size, weight limit, material and delivery time.

**SEO:** unique title, description, canonical and Open Graph per page; `Product`, breadcrumb and organization schema; sitemap, robots, one `h1`, alt text. Domain not bought: `https://comfura.pk` is a placeholder, all URLs come from config. Keep `noindex` (config flag) until real data is in.

**Speed:** server components by default, self-hosted fonts, local WebP/AVIF, lazy loading. Lighthouse mobile 90+.

**Never:** invent reviews, warranty, discounts, stock, showroom or delivery promises; copy competitors' content; hardcode secrets; add needless libraries; deploy without approval.

**Stages (stop for approval after each):** 1) setup and design, 2) pages and data, 3) features, 4) SEO and speed, 5) testing and handover.

**Done when:** build passes; product HTML contains its data and schema without JavaScript; features work; no overflow at 360px; 1440px checked; no old brand, sofa/table content or remote images; samples marked; prototype preview box removed; report real results and failures.
