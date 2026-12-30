# Chairish — Project Specification (Developer Handbook)

> **Purpose of this document.** This is the single source of truth for the Chairish website. It describes the business, the rules, every page, every component, the data model, the admin workflows, the design system and the decisions already made with the client. Hand it to any developer or LLM and they should be able to continue the work without asking basic questions.
>
> **Status (Dec 2026):** A clickable, single-file React prototype exists and has been approved page by page. The next step is turning it into a production website (real database, real photos, real admin login).

---

## Table of contents

1. [Business overview](#1-business-overview)
2. [Core business rules](#2-core-business-rules)
3. [Users and roles](#3-users-and-roles)
4. [Site map and navigation](#4-site-map-and-navigation)
5. [Page-by-page specification (storefront)](#5-page-by-page-specification-storefront)
6. [Global components](#6-global-components)
7. [WhatsApp integration](#7-whatsapp-integration)
8. [Admin panel specification](#8-admin-panel-specification)
9. [Data model](#9-data-model)
10. [Sample data (current prototype)](#10-sample-data-current-prototype)
11. [Design system](#11-design-system)
12. [Motion and interaction rules](#12-motion-and-interaction-rules)
13. [Responsive behaviour](#13-responsive-behaviour)
14. [Content and copy rules](#14-content-and-copy-rules)
15. [Accessibility requirements](#15-accessibility-requirements)
16. [Current prototype — technical notes](#16-current-prototype--technical-notes)
17. [Production build — recommended architecture](#17-production-build--recommended-architecture)
18. [Decision log (what the client asked for and rejected)](#18-decision-log-what-the-client-asked-for-and-rejected)
19. [Placeholders that must be replaced before launch](#19-placeholders-that-must-be-replaced-before-launch)
20. [Acceptance checklist](#20-acceptance-checklist)

---

## 1. Business overview

| Item | Detail |
|---|---|
| Brand | **Chairish** (always written exactly like this, in the serif display font) |
| Market | Pakistan (Lahore showroom; delivery to Lahore, Karachi, Islamabad and nationwide by freight) |
| What they sell | Commercial **and** residential furniture: executive chairs, mesh task chairs, sofas and lounge chairs, conference and dining tables, workstations and desks, credenzas and storage |
| Catalog size | **100–150 products** (the prototype shows 12 sample products; category counts assume ~125) |
| Currency | **PKR only**, written as `Rs. 145,000` (Western comma grouping, no decimals) |
| Sales model | **Catalog + inquiry. There is NO cart, NO checkout, NO online payment.** Every purchase starts as a WhatsApp conversation, a bulk-quote request or a showroom visit. |
| Primary conversion | Customer taps a WhatsApp button → WhatsApp opens with a pre-written message containing the product name, SKU and price. |
| Secondary conversions | "Request a custom or bulk quote" form, "Book a showroom visit" form. Both create an **Inquiry** in the admin. |
| Customers | Offices and companies (bulk, fit-outs), schools/clinics, and home buyers |
| Structural reference | Category organisation inspired by masteroffisys.com (no copying of logos or text). Hero inspired by poshish.pk (full-width image slideshow + offer strip). Footer was originally inspired by furniturecity.com.pk but was later simplified at the client's request. |

---

## 2. Core business rules

### 2.1 Selling and pricing
1. **No cart / checkout / payment** anywhere. Do not add "Add to cart", "Buy now", quantity steppers, or payment icons.
2. **Every product shows its price publicly** in PKR.
3. Price format: `'Rs. ' + n.toLocaleString('en-US')` → `Rs. 145,000`. Always `tabular-nums`, never wraps (`whitespace-nowrap`).
4. **Sale price:** a product may have a `was` (compare-at) price. A sale is shown **only if `was > price`**. When on sale:
   - "Sale" badge (bronze background) on the image,
   - current price in bronze, old price struck through in grey,
   - a line `Save Rs. X` (X = was − price).
5. **Do NOT mention GST / tax anywhere** (client removed it explicitly). Footer says only "Prices in PKR".
6. Free delivery threshold is a setting (`freeDelivery`, default Rs. 150,000). Used in copy and in the "Free installation" card badge (featured, in-stock items priced above Rs. 150,000).
7. Bulk pricing is quoted individually for **10+ units** (copy rule, not computed).

### 2.2 Stock
- Each product is either **In stock** (`stock: true`) or **Made to order** (`stock: false`).
- In stock → green dot + "In stock" / card line "Ready to deliver".
- Made to order → hollow dot + "Made to order" badge on image, card line "Delivery in 3–4 weeks" (taken from `lead` after the `·`).
- `lead` format convention: `"In stock · 3–5 working days"` or `"Made to order · 3–4 weeks"`.

### 2.3 SKUs
- Format: `CH-<TYPE>-<NUMBER>` e.g. `CH-EX-104`.
  - `EX` executive, `TK` task chair, `LG` lounge/sofa, `TB` table, `WS` workstation/desk, `CR` credenza/storage.
- SKUs are **unique** (admin blocks duplicates), stored uppercase, displayed with letter-spacing (`tracking ~0.12em`), tabular numbers.

### 2.4 Materials (filter values — fixed list)
`Full-Grain Leather`, `Breathable Mesh`, `Solid Ash/Sheesham Wood` (shown as "Solid wood" in filter chips), `Bouclé`.

### 2.5 Inquiries
- Created from: bulk/custom quote form (product page), showroom visit form (Contact page). WhatsApp button clicks are not tracked in the prototype (production: optional click logging).
- Statuses (fixed, in this order): **New → Contacted → Quoted → Won / Lost**.
- New inquiries start as `New`. The admin sidebar/bottom bar shows a badge with the count of `New`.
- "Quotes in progress" KPI = sum over inquiries with status Contacted or Quoted of (`product.price × qty`).

### 2.6 Homepage content rules
- Hero slideshow: up to N slides, each can be hidden (`active: false`). Hidden slides never render. If no slide is active, the hero section is not rendered.
- Offer strip: **max 3** lines.
- Featured products: products with `featured: true`; homepage shows the **first 8**.

### 2.7 Navigation rule
- Desktop main menu (fixed order): **Home · Executive Chairs · Sofas & Lounge · Tables · Shop all · About · Contact**.
- The three category links come from a single config constant `NAV_CATS = ['exec', 'lounge', 'tables']` — swap IDs there to change them.
- No dropdown menus (client tried a dropdown and rejected it).

---

## 3. Users and roles

| Role | Access |
|---|---|
| **Visitor / customer** | Browses storefront, searches, filters, opens WhatsApp, submits quote / visit forms. No account, no login. |
| **Admin (showroom manager)** | Manages products, prices, stock, photos, categories, homepage content, inquiries and business settings. Prototype has no login; production must add authentication (see §17). |

Optional production roles: `owner` (everything incl. settings) and `staff` (products + inquiries only).

---

## 4. Site map and navigation

```
Storefront
├── Home                 /
├── Shop (catalog)       /shop                (optional ?category=exec&q=...)
│   └── Category view    /shop/<categoryId>
├── Product detail       /product/<sku-or-slug>
├── About                /about
└── Contact / Showroom   /contact

Admin (separate layout, no storefront header/footer)
├── Overview (dashboard) /admin
├── Products             /admin/products
├── Categories           /admin/categories
├── Homepage             /admin/homepage
├── Inquiries            /admin/inquiries
└── Settings             /admin/settings
```

In the prototype there is no URL routing: a `page` state switches views, and a floating **"Design preview"** box (bottom-left) lets the client jump to any page, including the Admin. **That preview box is NOT part of the real website** — remove it in production.

---

## 5. Page-by-page specification (storefront)

### 5.1 Header (all storefront pages)
**Desktop (≥ 768px):**
- Row 1 (72px, white): left = search trigger (looks like an underlined input "Search chairs, tables, SKU…"), centre = **Chairish** wordmark (serif, ~36px), right = "Sales & showroom / phone number" (≥1024px) + green **WhatsApp us** button.
- Row 2 (44px): the main menu (see §2.7), centred.
  - Hover: a thin bronze underline grows from the centre.
  - Active page: text turns bronze + underline stays visible.
- **Sticky behaviour:** when scrolling, Row 1 scrolls away and only Row 2 (the menu) stays pinned (`position: sticky; top: -73px`).

**Mobile (< 768px):**
- One 72px row: left = hamburger + search icon, centre = Chairish, right = square green WhatsApp icon button. Whole row stays sticky.
- Hamburger opens the **mobile menu drawer** (see §6.3).

### 5.2 Home
Order of sections:
1. **Hero slideshow** (poshish.pk style)
   - Full-width image slides, height `min(600px, 68vh)` on desktop, 16:7 on tablet, 4:3 on phone.
   - Each slide: photo (or fallback drawing), a small light panel (92% alabaster) with label (e.g. "Executive Offices"), heading (serif, 28–52px) and black **Shop now** button → opens Shop filtered to the slide's category. Clicking anywhere on the slide also opens that category.
   - On phones the text block sits **under** the image (centred).
   - Controls: dots (bottom centre), pause/play, prev/next arrows (appear on hover, desktop), keyboard ← →.
   - Autoplay every 6s, crossfade 1s. Starts paused if user prefers reduced motion.
2. **Offer strip** (beige band): up to 3 messages. Desktop shows all side by side; mobile rotates one every 4s.
3. **Shop by category**: 6 tiles (2 cols mobile, 6 cols desktop). Square image (first product of that category), name, "N items". Link "View all 125 pieces →" ("View all" on mobile).
4. **New in the showroom**: tabs **Featured / Seating / Tables & desks / Storage** + grid of up to 8 product cards + "View the full catalog" outline button.
5. **Corporate & bulk orders** split banner: image left, text right — heading "Fitting out an office? Send us the floor plan.", 4 tick bullets, buttons **Get a bulk quote** (WhatsApp) + **Book a showroom visit** (VisitButton, outline variant).
6. Footer.

### 5.3 Shop (catalog) — "All furniture"
Designed to feel like a premium furniture brand, NOT a WordPress sidebar shop.
1. **Editorial header:** breadcrumb `Home / Shop / <Category>`, big serif title ("All furniture" or category name), and a one-paragraph description per category (`CAT_INTRO`).
2. **Category tabs row:** All, Executive Chairs, Task Chairs, Sofas & Lounge, Tables, Workstations, Storage — each with a small superscript count (count respects current search/filters). Active tab has a thin ink underline that animates in.
3. **Sticky toolbar** (sticks under the header: top 72px mobile / 44px desktop, solid background):
   - **Filter** button (shows a count of active filters) → opens the **filter drawer** from the left.
   - Active filter **pills** (removable, desktop only) + "Clear all".
   - "N pieces" count, **Sort** select (Featured, Newest, Price low→high, Price high→low).
   - Grid density toggle 3 / 4 per row (desktop only).
4. **Filter drawer** contents:
   - Price bands (chips): Under Rs. 50,000 · Rs. 50,000–100,000 · Rs. 100,000–200,000 · Above Rs. 200,000 (single select, click again to clear).
   - Material chips (multi-select).
   - Availability switches: "In stock, ready to deliver", "On sale".
   - Footer: "Clear all" + "Show N pieces" (live count).
5. **Product grid:** 2 cols phone, 3/4 cols desktop. Product card spec §6.1.
6. **Empty state:** "Nothing matches just yet" + Clear filters + Ask on WhatsApp.
7. Bottom line: "Showing N of N sample pieces…" + **Can't find it? Ask us** (WhatsApp, includes category in message).

Filtering logic: search term (from header search) matches `name + sku + material + category name` (case-insensitive substring). All filters combine with AND.

### 5.4 Product detail
- Breadcrumb `Shop / <Category> / <Product>`.
- **Gallery (left, 7/12):** 3 views — Front, Detail (zoomed crop of the same photo), In room (room photo). Crossfade between them.
  - Desktop: vertical thumbnail column on the left.
  - Mobile: full-bleed image, tap left/right third to go prev/next, small line indicators below.
  - "Sale" badge if on sale.
- **Info (right, 5/12):**
  - SKU (small, letter-spaced) + stock status.
  - Product name (serif 32–48px), material line.
  - Price (+ struck old price + "You save Rs. X").
  - Finish swatches ("N finishes available") if more than one.
  - **Inquire on WhatsApp** (full width, green) and **Request a custom or bulk quote** (outline) buttons.
  - Two short facts with icons: "Delivery in 3–5 working days", "5 years warranty".
  - **Specification** list (label / value rows): Dimensions, Primary Frame/Wood, Upholstery/Finish, Load Rating, Delivery Lead Time, Warranty.
- **You may also like:** 4 products (same category first, then others).
- **Mobile sticky bottom bar:** product name + price + green **Inquire** button (hidden ≥1024px).
- **Bulk / custom quote modal:** fields — Your name*, Company, WhatsApp number*, Quantity (default 10), Delivery city (Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Other), Customisation notes. Shows an indicative total (`price × qty`). Submit → creates Inquiry (type "Bulk quote", status New) → success state with **Send on WhatsApp** button whose message contains all form fields.

### 5.5 About
1. Intro: label "About Chairish", heading "A workshop that answers its own phone.", one paragraph, two images (room + piece).
2. **How we build** (white band): 4 standards — Kiln-dried timber, Joinery before hardware, Tested seating, Printed prices (each title + one sentence).
3. CTA: "See the pieces in person" + **Book a showroom visit** (VisitButton) + **WhatsApp us**.

### 5.6 Contact / Showroom
- Left: label "Contact", heading "Visit the showroom", intro, a definition list (Address, Phone (WhatsApp) + landline, Email, Hours), **Chat on WhatsApp** button.
- Hours: Mon–Thu 10:00–19:00 · Friday 10:00–12:30 and 14:30–19:00 · Saturday 11:00–18:00 · Sunday by appointment.
- Right: **Book a showroom visit** form — Full name*, WhatsApp number*, Preferred date* (min = today, local date), Visitors (1–5+), Time slots (11:00 / 13:00 / 15:30 / 17:30 chips), "What are you furnishing?" chips (Office fit-out, Home, Executive cabin, Conference room, Bulk order). Submit button = VisitButton "Request this visit".
- Submit → creates Inquiry (type "Showroom visit", status New, date = chosen date, note = "time · purpose · party of N") → success panel with **Confirm on WhatsApp** + Edit details.
- On mobile the form is not boxed (flat, separated by a top rule).

### 5.7 Footer (simplified — client said the old one had "too many unwanted things")
White band, four columns (stacked on mobile):
1. **Chairish** + one-line description + social icons (Instagram, Facebook, YouTube).
2. **Shop**: the 6 categories + Shop all.
3. **Company**: About, Contact, Book a showroom visit.
4. **Showroom**: address, hours, phone.
Bottom line: "© 2026 Chairish Furniture · Prices in PKR" (+ "Sample address…" note only in prototype).

**Removed on purpose — do not add back unless asked:** newsletter signup, policy links (privacy, terms, returns), the 4-item "benefits" strip above the footer, duplicate contact blocks, dark/black footer.

---

## 6. Global components

### 6.1 Product card (storefront)
- Image 4:5 on a warm neutral (`--art`), no border.
- Badges top-left: **Sale** (bronze) and/or **Made to order** (white).
- Desktop hover: image lifts (-6px) with soft shadow, zooms to 1.06, crossfades to the room photo; a bar slides up with **Quick view** (white) + square green WhatsApp button; product name turns bronze.
- Below image: finish swatches (circles) + "N finishes", name, price row (sale price / struck old price), sub-line ("Save Rs. X" or "Ready to deliver" / "Delivery in …").
- **Mobile:** no overlay on the image; a full-width outlined **Inquire** button (WhatsApp icon, green text, soft green border, fills green on tap) sits at the bottom of each card. Buttons align across a row (card is `flex-col h-full`, button `mt-auto`).

### 6.2 Search panel
- Triggered by the header search (desktop) or the search icon (mobile). Never jumps straight to the Shop page.
- Slides down from the top (full screen on mobile). Big serif input, autofocus, Esc / X closes.
- Empty state: **Popular searches** chips (Leather chair, Mesh, Sofa, Sheesham, Conference table, Credenza) + **Browse categories** image tiles.
- Typing: live results (all words must match `name + sku + material + category`), up to 8 rows with thumbnail, name, SKU · category, price. Click → product page.
- Enter or **See all in shop** → sets the global search term and opens Shop.
- No results → message + **Ask on WhatsApp** (message includes the search term).
- Rendered through a **React portal into `document.body`** so nothing (floating buttons) overlaps it.

### 6.3 Mobile menu drawer
- Slides from the left, 88% width (max 380px), page behind dims (tap to close), Esc closes, body scroll locked.
- Top: Chairish + close (X).
- Large serif links (Home, Shop all, About, Contact) fading in one after another; active link bronze with a small bronze bar.
- "Collections": the 6 categories as a 2-column text list.
- Address + hours, phone, social icons.
- Pinned bottom: full-width green **Chat on WhatsApp**.
- Also rendered via portal (above the floating WhatsApp button).

### 6.4 Floating WhatsApp button
- Round 56px green button, bottom-right, soft pulse ring, wiggle on hover.
- After 4 seconds a tooltip bubble appears: "Need help choosing? Ask our team on WhatsApp about prices, sizes, finishes and delivery." (dismissable; dismissed when the button is clicked).
- Hidden on the admin; hidden on mobile product pages (the sticky Inquire bar replaces it).
- Do **not** claim reply times ("within minutes") — that is the client's promise to make.

### 6.5 Back-to-top button
- 44px white square with ↑, bottom-right **above** the floating WhatsApp button; fades in after 600px scroll; smooth scroll (instant if reduced motion). Raised above the sticky bar on mobile product pages. Not on admin.

### 6.6 VisitButton ("Book a showroom visit")
- Calendar-check icon + label (+ arrow that slides in on hover).
- Hover: colour fills from the left (bronze on the dark variant, ink on the outline variant), lifts 2px, calendar icon wiggles.
- Used on Home (outline), About, Contact submit ("Request this visit").

### 6.7 WhatsApp button (`WaButton`)
- Bright WhatsApp green `#1DAA61` (hover `#168F50`), white text, WhatsApp logo (official glyph SVG).
- Hover: lifts 2px, green glow shadow, logo wiggles.
- Labels used: "Inquire on WhatsApp", "Inquire", "WhatsApp us", "Chat on WhatsApp", "Ask on WhatsApp", "Get a bulk quote", "Send on WhatsApp", "Confirm on WhatsApp", "Reply" (admin).

### 6.8 Photo with fallback (`Photo` / `Pic`)
- Every image renders a **fallback drawing underneath** and the real photo on top with `opacity: 0` until `onLoad` (naturalWidth > 0). If the photo never loads, the drawing stays — **never show broken-image icons or alt text**.
- `Pic({ p, view })`: view 0 = product photo, 1 = zoomed detail (CSS scale 1.7), 2 = room photo (`p.room`).

---

## 7. WhatsApp integration

- Link format: `https://wa.me/<number>?text=<urlencoded message>` where `<number>` = `SITE.wa` (digits only, with country code, e.g. `923001234567`). Must open in a new tab (`target="_blank" rel="noopener noreferrer"`).
- **Product message:**
  `Assalam o Alaikum, I'd like to inquire about the {name} ({sku}) listed at Rs. {price}.`
- **General message:** `Assalam o Alaikum, I'd like to inquire about Chairish furniture.`
- Extras appended for context, e.g. bulk quote details (name, company, quantity, city, notes), showroom visit details, search term, category ("I'm looking for tables."), hero slide range ("I'm interested in your executive offices range.").
- **Admin reply link** to a customer: converts a local number `03xx xxxxxxx` → `92` + number without leading 0, message: `Assalam o Alaikum {firstName}, this is Chairish regarding your {type} request for {sku}.`
- The WhatsApp number is editable in **Admin → Settings**; every button reads it live.

---

## 8. Admin panel specification

Separate layout. Desktop: left sidebar (240px) with nav, "View live site" button and a sample account chip. Mobile: sticky top bar (Chairish Admin + View site) and a **bottom tab bar** with 6 icons (Overview, Products, Categories, Homepage, Inquiries, Settings), active tab has a bronze line, Inquiries shows the New-count badge.

### 8.1 Overview (dashboard)
- Greeting by local time (Good morning / afternoon / evening).
- KPIs: Products listed (+ in stock), Open inquiries (New + Contacted), Quotes in progress (Rs.), Won this month (+ % of all).
- **Latest inquiries** (5) with status pills.
- **Needs attention:** made-to-order products (Edit link), number of products without a real photo (Add photos).
- Quick actions: Inquiries, Add product.

### 8.2 Products
- Search (name/SKU), category filter, stock filter, **Add product**.
- Desktop: table with checkbox, thumbnail, name + SKU, category, stock switch, featured star, price, view-on-site and edit icons.
- Mobile: stacked cards (thumbnail, name, SKU · category, checkbox, tap-to-edit price, star, stock switch).
- **Quick price update:** click the price → inline input → ✓ saves / ✕ or Esc cancels; row flashes green on save.
- **Bulk actions** (when items are selected): adjust prices by ±% (rounded to nearest Rs. 500), Mark in stock, Mark made to order, Feature on home, Clear. Desktop: dark bar above the table; mobile: fixed bar above the bottom tabs.
- **Edit / Add drawer** (right side): photo upload (click or drag-drop), name*, SKU* (unique, uppercase), category, material, price*, compare-at price (sale only if higher), delivery lead time, In stock switch, Feature on homepage switch, spec fields (dimensions, frame, finish, load rating, warranty), finish swatches (add via colour picker, click to remove). Validation message if required fields missing or SKU duplicated. Delete requires a second "Confirm delete" click.

### 8.3 Categories
- List in display order with thumbnail, inline-editable name, "N listed · M in catalog", move up/down.
- Renaming updates the storefront menu, filters and product pages immediately.
- **Add a category** form.

### 8.4 Homepage
- **Hero slideshow** manager: list (thumbnail, label, Live/Hidden), reorder, select one to edit: photo upload (recommended 2400 × 1050 px, furniture on the right half), small label, heading, "Shop now opens" category, Show on homepage switch.
- **Offer strip:** up to 3 editable lines, remove / add.
- **Featured on homepage:** switch per product (first 8 show).

### 8.5 Inquiries
- Status filter tabs with counts (All, New, Contacted, Quoted, Won, Lost) + search (name, company, SKU, city).
- Desktop table: customer, type, product (qty × price), city, date, status select (colour-coded), WhatsApp reply.
- Mobile cards: name + company, status select, type · product × qty, city · date, **Reply** (WhatsApp) + **Details & notes**.
- Detail drawer: all fields, status buttons, editable notes, Reply on WhatsApp.
- Status colours: New = bronze, Contacted = beige, Quoted = pale green, Won = dark green, Lost = grey.

### 8.6 Settings
- WhatsApp Business number (digits only), sales phone, landline, email, showroom address, opening hours, free-delivery threshold.
- Save → header, footer, contact page and all WhatsApp links use the new values.

---

## 9. Data model

TypeScript-style definitions (production should mirror these in the DB).

```ts
type Material = 'Full-Grain Leather' | 'Breathable Mesh' | 'Solid Ash/Sheesham Wood' | 'Bouclé';
type CategoryId = string; // seeds: 'exec' | 'task' | 'lounge' | 'tables' | 'work' | 'storage'

interface Category {
  id: CategoryId;
  name: string;        // long name, e.g. "Conference & Dining Tables"
  short?: string;      // menu name, e.g. "Tables"
  count: number;       // items in the full catalog (prototype: static; production: computed)
  sortOrder: number;
  description?: string; // shop page intro (CAT_INTRO)
}

interface Product {
  id: number;
  sku: string;          // unique, CH-XX-000
  name: string;
  cat: CategoryId;
  mat: Material;
  price: number;        // PKR integer
  was?: number;         // compare-at price; sale only if was > price
  stock: boolean;       // true = in stock, false = made to order
  featured: boolean;    // homepage
  finishes: string[];   // hex colours for swatches
  img: string;          // main product photo (4:5)
  room?: string;        // lifestyle/room photo
  images?: string[];    // production: full gallery
  dims: string; frame: string; finish: string; load: string;
  lead: string;         // "In stock · 3–5 working days"
  warranty: string;     // "5 years frame, 2 years mechanism"
  // prototype-only (fallback drawing): kind, tone
  createdAt?: string; updatedAt?: string;
}

type InquiryType = 'Bulk quote' | 'Showroom visit' | 'WhatsApp';
type InquiryStatus = 'New' | 'Contacted' | 'Quoted' | 'Won' | 'Lost';

interface Inquiry {
  id: number;
  type: InquiryType;
  name: string; company?: string; phone: string;
  sku?: string; qty?: number; city: string;
  date: string;          // YYYY-MM-DD (local date; visit = chosen date)
  status: InquiryStatus; // default 'New'
  note?: string;
}

interface HeroSlide {
  id: string; cat: CategoryId; label: string; title: string;
  img: string; active: boolean; sortOrder: number;
}

interface SiteSettings {
  wa: string;            // "923001234567"
  phone: string; landline: string; email: string;
  address: string; hours: string;
  freeDelivery: number;  // PKR
  promos: string[];      // max 3
  navCats: CategoryId[]; // 3 menu categories
}
```

---

## 10. Sample data (current prototype)

| SKU | Name | Category | Material | Price | Was | Stock | Featured |
|---|---|---|---|---|---|---|---|
| CH-EX-104 | Marlow Executive High-Back | exec | Full-Grain Leather | 145,000 | 165,000 | ✓ | ✓ |
| CH-EX-118 | Rawal Leather Mid-Back | exec | Full-Grain Leather | 98,500 | — | ✓ | ✓ |
| CH-TK-212 | Ayr Breathable Mesh Task Chair | task | Breathable Mesh | 42,000 | 48,000 | ✓ | ✓ |
| CH-TK-230 | Kestrel Ergonomic Mesh Pro | task | Breathable Mesh | 68,500 | — | made to order | ✓ |
| CH-LG-305 | Shalimar Three-Seat Sofa | lounge | Bouclé | 265,000 | 295,000 | ✓ | ✓ |
| CH-LG-318 | Hunza Bouclé Lounge Chair | lounge | Bouclé | 89,000 | — | ✓ | ✓ |
| CH-TB-402 | Margalla 12-Seat Conference Table | tables | Solid Ash/Sheesham | 385,000 | — | made to order | ✓ |
| CH-TB-415 | Sheesham Six-Seat Dining Table | tables | Solid Ash/Sheesham | 172,000 | 189,000 | ✓ | ✓ |
| CH-WS-501 | Grid Four-Person Workstation | work | Solid Ash/Sheesham | 312,000 | — | ✓ | — |
| CH-WS-514 | Linea Height-Adjustable Desk | work | Solid Ash/Sheesham | 128,000 | 142,000 | ✓ | — |
| CH-CR-603 | Indus Sheesham Credenza | storage | Solid Ash/Sheesham | 118,000 | — | ✓ | — |
| CH-CR-611 | Kohsar Executive Credenza | storage | Solid Ash/Sheesham | 96,000 | — | made to order | — |

Categories (id → menu name / full name / catalog count): exec → Executive Chairs / Executive Chairs / 24 · task → Task Chairs / Mesh Task Chairs / 31 · lounge → Sofas & Lounge / Lounge & Sofas / 18 · tables → Tables / Conference & Dining Tables / 22 · work → Workstations / Workstations & Desks / 16 · storage → Storage / Credenzas & Storage / 14 (total 125).

Hero slides: Executive Offices → exec · Conference Rooms → tables · Living Rooms → lounge · Dining → tables · Workstations → work.

Offer strip: "Corporate fit-outs: free space-planning consultation" · "Free installation in Lahore, Karachi and Islamabad" · "Bulk pricing from 10 units — ask on WhatsApp".

Six sample inquiries exist (mixed types/statuses) for the admin demo. **All sale prices, finishes, inquiries, counts, address, phone and email are sample data.**

---

## 11. Design system

### 11.1 Concept
"Architectural Showroom Light" — a bright, gallery-like furniture showroom. Calm, precise, editorial. Must look like work from a top design studio, **never like an AI template**.

### 11.2 Colour tokens (CSS variables on `:root`)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#F6F5F2` | Page background (warm alabaster) |
| `--surface` | `#FFFFFF` | Header, cards, panels, footer |
| `--line` | `#E3E0D8` | 1px hairline borders/dividers |
| `--ink` | `#141619` | Text, primary dark buttons |
| `--muted` | `#6A6862` | Secondary text |
| `--accent` | `#9E6230` | Burnished cognac bronze: active nav, sale price, labels, hover fills, icons |
| `--wa` | `#1E563A` | Deep pine: "In stock" text, success states, admin switches |
| `--wab` | `#1DAA61` | WhatsApp button green |
| `--wabh` | `#168F50` | WhatsApp button hover |
| `--art` | `#ECE9E2` | Image placeholder background |
| Offer strip | `#EFE9DF` | Beige band |

Rules: no purple/indigo/neon, no gradients as decoration, no glassmorphism, no heavy shadows (only soft hover shadows), no dark/black bands (client rejected black footer and black announcement bar).

### 11.3 Typography (Google Fonts)
- **Display / wordmark:** `Fraunces` (serif) — Chairish logo, page titles, section headings, big menu links. Sizes 28–68px, line-height ~1.02–1.1, slight negative tracking.
- **UI / body:** `Jost` (geometric sans) — everything else. Body 15–17px, small labels 12.5–13px (never below 12px).
- Prices and dimensions: `tabular-nums`.
- SKUs: letter-spaced (`~0.12em`).
- Labels are **sentence case**; avoid ALL-CAPS tracked "eyebrow" labels (they were removed as "AI-looking").

### 11.4 Shape
- Corners 0–4px (mostly square). **Exceptions:** finish swatches, status dots and the floating WhatsApp button are round.
- 1px hairline borders; generous white space; max content width 1320px; side padding 20px (mobile) / 32px (desktop).

### 11.5 Icons
`lucide-react` line icons (stroke ~1.5) + the official WhatsApp glyph (from simple-icons). No icon-in-circle grids.

---

## 12. Motion and interaction rules

- Standard easing: `cubic-bezier(0.22, 1, 0.36, 1)`, durations 300–700ms.
- Image hover zoom inside `overflow:hidden` frames (cards 1.06, category tiles 1.08).
- Cards and category tiles lift 6px with a soft shadow on hover (desktop only).
- Nav underline grows from centre on hover.
- WhatsApp icons **wiggle** on hover (`@keyframes wiggle`), floating button **pulses** (`@keyframes waPulse`).
- VisitButton colour-fills from the left.
- Gallery crossfade; drawers slide; modals fade + rise.
- **All motion is disabled under `prefers-reduced-motion: reduce`.**

---

## 13. Responsive behaviour

Breakpoints (Tailwind): `sm 640`, `md 768`, `lg 1024`, `xl 1280`. Tested at 360, 390, 768, 1024, 1440px with **no horizontal overflow** on any page.

| Area | Phone | Desktop |
|---|---|---|
| Header | 1 row, hamburger + search icons, centred logo, WA icon | 2 rows, top row scrolls away, menu sticks |
| Navigation | Drawer menu | Inline menu with hover underline |
| Hero | Image then text below, 4:3 | Text panel over image |
| Product grid | 2 columns, Inquire button per card | 3–4 columns, hover overlay |
| Shop filters | Filter button → drawer | Same drawer + active pills |
| Product page | Full-bleed gallery, sticky price/Inquire bar | 2-column layout |
| Footer | Stacked columns | 4 columns |
| Admin nav | Bottom tab bar | Left sidebar |
| Admin tables | Cards | Tables |

Inputs use 16px font on mobile (prevents iOS zoom). Touch targets ≥ 40–44px.

---

## 14. Content and copy rules

- Language: English, plain and specific. Greeting in WhatsApp messages: "Assalam o Alaikum".
- **Forbidden clichés:** "Elevate your space", "Unleash comfort", "Seamless experience" and similar AI-sounding marketing lines.
- Never invent testimonials, awards, reply-time promises or certifications for the client.
- Mark sample data as sample in the prototype; remove those notes in production.
- No GST/tax wording.

---

## 15. Accessibility requirements

- Semantic buttons/links; `aria-label` on icon-only buttons; `aria-current="page"` on active nav; `aria-expanded` on menu trigger; dialogs have `role="dialog" aria-modal="true"` and close on Esc.
- Visible focus outlines (bronze/green).
- Images: product photos have `alt` = product name in production (prototype hides alt to avoid broken-image text; restore proper alts once real photos are hosted).
- Respect reduced motion. Colour is never the only signal (status pills also have text).

---

## 16. Current prototype — technical notes

- **Single file** `index.html` (~1,460 lines). React 18.3.1 UMD + ReactDOM (cdnjs), `lucide-react@0.460.0` UMD (expects global `react`, so `window.react = window.React` is set first), `@babel/standalone` compiles JSX in the browser, Tailwind Play CDN with `fontFamily.serif = var(--serif)` and `fontFamily.sans = var(--sans)`.
- Hosted as a claude.ai artifact (private link). **The claude.ai viewer blocks all remote images**, so Unsplash photos only show when the HTML file is opened directly in a browser; inside the viewer the drawn SVG fallbacks show.
- State lives in `App` (`useState`): products, inquiries, categories, slides, promos, site settings, current page, search term, category. Some modules read globals (`CATEGORIES`, `SLIDES`, `PROMOS`, `SITE`) which the App mutates in place before `setState` — a prototype shortcut; replace with a proper store/API in production.
- Theme tokens are applied to `document.documentElement` in a `useLayoutEffect` so React portals (search panel, mobile menu) inherit them.
- Fallback product art: `Art({kind, tone, view})` draws studio-style SVG furniture (`exec`, `mesh`, `sofa`, `lounge`, `conf`, `dining`, `work`, `desk`, `cred`). `Scene` draws room scenes for hero slides.
- Photos currently point to Unsplash (`images.unsplash.com/photo-<id>?auto=format&fit=crop&w=900&h=1125&q=75`) — **placeholders only**; two may not match their product exactly. Replace with the client's own photography.
- Nothing persists: every change resets on reload.
- Removed in the prototype history: "Concept B — Executive Dark Studio" (deleted entirely), dropdown menu, newsletter, black footer, announcement bar.

Main component map:
```
App
├── PreviewBar (prototype only)
├── Header → HeaderA (+ SearchPanel portal, mobile menu portal)
├── Home → HomeA (HeroSlider, PromoStrip, category tiles, tabs + CardA grid, corporate banner)
├── Catalog (header, tabs, sticky toolbar, filter drawer, grid)
├── Detail (gallery, info, specs, related, sticky bar, quote Modal)
├── About · Contact
├── Footer → FooterA
├── BackToTop · FloatWA
└── Admin (ADashboard, AProducts, ACategories, AHomepage, AInquiries, ASettings, Drawer, PhotoInput, Switch)
```

---

## 17. Production build — recommended architecture

| Concern | Recommendation |
|---|---|
| Framework | Next.js (App Router) + TypeScript + Tailwind (keep the same tokens/classes) |
| Rendering | Static/ISR for storefront pages (SEO), client components for filters, search, drawers |
| Database | PostgreSQL (Supabase/Neon) or similar; tables: `categories`, `products`, `product_images`, `inquiries`, `hero_slides`, `settings` |
| Images | Object storage + CDN (Cloudinary / Supabase Storage / S3) with on-the-fly resizing (4:5 product, 16:7 hero, WebP) |
| Admin auth | Email + password or magic link (Supabase Auth / NextAuth), admin routes protected by middleware; roles owner/staff |
| Forms | Server actions / API routes that insert an `Inquiry`, validate Pakistani phone numbers (`03xx xxxxxxx` or `+92…`), rate-limit + honeypot against spam |
| Notifications (optional) | Email/WhatsApp Business API alert to the showroom when a new inquiry arrives |
| Search | Simple `ILIKE` across name/sku/material/category for ~150 products; client-side filtering is fine |
| SEO | Per-page `<title>`/meta, Open Graph images, `Product` JSON-LD (with `priceCurrency: PKR`, `availability`), `LocalBusiness`/`FurnitureStore` JSON-LD for the showroom, sitemap.xml |
| Analytics | Track WhatsApp click events (product SKU, location on page), quote submissions, visit bookings |
| URLs | `/shop`, `/shop/[category]`, `/product/[slug]`, readable slugs from product names, keep SKU visible on page |
| Performance | `next/image`, lazy loading below the fold, fonts via `next/font` (Fraunces, Jost) |

Suggested API surface:
```
GET    /api/products?category=&q=&material=&band=&stock=&sale=&sort=
GET    /api/products/:slug
POST   /api/inquiries            (public: bulk quote / showroom visit)
GET    /api/admin/inquiries      PATCH /api/admin/inquiries/:id
POST   /api/admin/products       PATCH /api/admin/products/:id   DELETE …
PATCH  /api/admin/products/bulk  ({ ids, action: 'price%'|'stock'|'feature', value })
CRUD   /api/admin/categories, /api/admin/hero-slides
GET/PUT /api/admin/settings
POST   /api/admin/uploads        (signed upload URL)
```

---

## 18. Decision log (what the client asked for and rejected)

| Request / feedback | Outcome |
|---|---|
| Two concepts (Light / Executive Dark) | Concept A kept; **Executive Dark deleted** |
| "Should not look AI-built" | Removed tracked caps labels, icon circles, generic copy; editorial serif + clean sans |
| Hero like poshish.pk, minimal | Full-width slideshow, light panel, dots + pause, offer strip below |
| Footer like furniturecity.com.pk | Built, then **simplified** (newsletter, policies, benefits strip removed) |
| No black footer / black bars | All bands light |
| Two navigation menus confusing | Prototype controls moved into a small floating box |
| Remove GST wording | Done |
| Minimal navbar → dropdown → **3 categories inline** | Final: Home · Executive Chairs · Sofas & Lounge · Tables · Shop all · About · Contact |
| Shop page looked like WordPress | Redesigned: editorial header, tabs, sticky toolbar, filter drawer |
| Header top row hides on scroll | Menu row stays sticky |
| Search jumped to Shop | Replaced with live search panel |
| WhatsApp not eye-catching | Bright green, floating pulse button + tooltip |
| Hover animations wanted | Cards, category tiles, nav, WhatsApp, visit buttons |
| Mobile looked unprofessional | Mobile header + drawer menu, card Inquire button, sticky product bar, admin bottom tabs |
| Real photos | Unsplash placeholders (blocked inside the claude.ai viewer); 3D-render approach was started and cancelled at the client's request |

---

## 19. Placeholders that must be replaced before launch

- [ ] WhatsApp Business number (`923000000000`)
- [ ] Phone `0300 000 0000`, landline `042 0000 0000`, email `sales@chairish.example`
- [ ] Showroom address "Plot 21, Main Boulevard, Gulberg III, Lahore" and opening hours
- [ ] Social media URLs (currently `#`)
- [ ] All product data (names, prices, sale prices, specs, finishes, lead times, warranties)
- [ ] Category catalog counts (compute from DB)
- [ ] All photography (products 4:5, rooms, hero 2400×1050)
- [ ] Sample inquiries and the "Showroom manager / Sample account" chip
- [ ] "Sample …" notes in the footer/contact/admin
- [ ] Prototype-only "Design preview" floating box
- [ ] Free-delivery threshold and offer-strip claims (confirm with client)

---

## 20. Acceptance checklist

- [ ] No cart/checkout/payment anywhere; every product shows a PKR price.
- [ ] Every WhatsApp button opens `wa.me` with the correct number and a pre-filled message including name, SKU and price (product context).
- [ ] Sale logic: badge + struck price + "Save Rs." only when `was > price`.
- [ ] Shop: category tabs, filter drawer (price band, material, in stock, on sale), sort, counts and empty state all work together.
- [ ] Search panel shows live results and never dumps the user on an empty page.
- [ ] Quote form and visit form create Inquiries visible in Admin with status New.
- [ ] Admin can edit price inline, bulk-adjust prices, toggle stock/featured, upload photos, add/delete products (with confirm), rename/reorder categories, manage hero slides and offers, change statuses/notes, change settings — and the storefront reflects changes.
- [ ] No horizontal scrolling at 360px; mobile drawer, sticky bars and floating buttons never overlap each other.
- [ ] Broken images never show; fallback is used.
- [ ] Reduced-motion users get no animations.
- [ ] No GST mention; no AI-cliché copy; no invented claims.
- [ ] Colours, fonts and corner radii follow §11.
