import reviews from "@/data/reviews.json";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/config";

export type Review = { id: string; name: string; city: string; sku: string; rating: number; text: string; photos?: string[] };

// Only reviews approved in the admin are listed. Pass a sku to show one chair's reviews.
// Placeholders to show the layout. The wording says so, and they disappear when a real review is
// added or the site goes public (SITE.indexable).
const DEMO: Review[] = [
  ["Lahore", 5, "the seat is comfortable through a full working day."],
  ["Karachi", 4, "easy to order on WhatsApp and it arrived on time."],
  ["Islamabad", 5, "the chair looks the same as in the photos."],
  ["Rawalpindi", 5, "good back support for long study hours."],
  ["Faisalabad", 4, "sturdy and simple to adjust."],
  ["Multan", 5, "the team answered all my questions before I ordered."],
  ["Peshawar", 3, "comfortable, but I wanted more colour choices."],
  ["Sialkot", 5, "we ordered for the office and everyone is happy."],
  ["Gujranwala", 4, "nice finish and the wheels move smoothly."],
  ["Quetta", 5, "paid the delivery charges first and the rest at the door."],
  ["Sargodha", 5, "the height adjustment works well with my desk."],
  ["Bahawalpur", 4, "good value for the price."],
  ["Sukkur", 5, "my back feels better after long shifts."],
  ["Abbottabad", 4, "packed well and arrived without damage."],
  ["Sahiwal", 5, "the seat cushion is soft but firm enough."],
  ["Mardan", 4, "looks smart in our reception area."],
  ["Sheikhupura", 5, "quick replies on WhatsApp."],
  ["Jhelum", 3, "good chair, delivery took one extra day."],
  ["Hyderabad", 5, "we bought a set for our clinic."],
  ["Okara", 4, "simple to use and easy to clean."],
].map(([city, rating, text], i) => ({ id: `d${i}`, name: "Customer name", city: String(city), sku: "", photos: i % 2 ? undefined : [["pack-office", "pack-home", "pack-cafe", "pack-other", "pack-hospital"][(i / 2) % 5] + ".webp"], rating: Number(rating), text: `Example text: ${text}` }));

// Newest first, with the average. Pass a sku for one chair's reviews.
export function reviewsFor(sku?: string) {
  const real = (reviews as Review[]).filter((r) => (sku ? r.sku === sku : true)).reverse();
  const list = !real.length && !SITE.indexable && PRODUCTS.some((p) => p.sku === sku && p.sample) ? DEMO : real;
  const average = list.reduce((sum, r) => sum + r.rating, 0) / (list.length || 1);
  return { list, average };
}
