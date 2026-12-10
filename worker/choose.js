// Per-guide editorial sections (Dec 2026, for the AdSense "low value content" fix):
//  1. budgetNote: a "quick picks by budget" summary computed from the page's own in-stock products.
//  2. chooseNote: a "How to choose" section written once per guide (choose-notes.json, made by the box's
//     local model under strict rules: no brands, no stats, no prices, no testing claims; checked before saving).
import NOTES from "./choose-notes.json" with { type: "json" };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const plain = s => esc(String(s ?? "").replace(/\*+/g, "").replace(/\s+-\s*(?=\S)/g, " - ").trim());
const money = c => "$" + (c / 100).toLocaleString("en-US", { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 });
const lc = s => s.charAt(0).toLowerCase() + s.slice(1);

export const hasChooseNote = slug => !!NOTES[slug];

export function chooseNote(slug, keyword) {
  const n = NOTES[slug];
  if (!n) return "";
  return `<section class="choose"><h2 style="font-family:Georgia,serif">How to choose ${esc(lc(keyword))}</h2>
${n.choose.map(c => `<h3>${plain(c.h)}</h3><p>${plain(c.t)}</p>`).join("")}
<h3>What to skip</h3><ul>${n.avoid.map(a => `<li>${plain(a)}</li>`).join("")}</ul>
<h3>Not into shopping?</h3><ul>${n.beyond.map(b => `<li>${plain(b)}</li>`).join("")}</ul>
<h3>When to order</h3><p>${plain(n.timing)}</p>
<p class="muted" style="font-size:.85rem">This buying advice was drafted with AI from the guide's topic and checked against our rules: it names no products or brands and makes no claims about testing.</p></section>`;
}

const TIERS = [[0, 2500, "Under $25"], [2500, 5000, "$25 to $50"], [5000, 10000, "$50 to $100"], [10000, Infinity, "$100 and up"]];
export function budgetNote(cards) {
  const priced = (cards || []).filter(c => Number(c.price_cents) > 0);
  if (priced.length < 4) return "";
  const rows = TIERS.map(([lo, hi, label]) => {
    const t = priced.filter(c => c.price_cents >= lo && c.price_cents < hi);
    if (!t.length) return "";
    const first = t[0], cheapest = t.reduce((a, b) => (b.price_cents < a.price_cents ? b : a));
    const pick = `<b>${esc(first.title)}</b> (${money(first.price_cents)} at ${esc(first.merchant)})`;
    const low = cheapest !== first ? `; lowest price in this range: ${esc(cheapest.title)} at ${money(cheapest.price_cents)}` : "";
    return `<li><b>${label}:</b> ${t.length} ${t.length === 1 ? "pick" : "picks"}. Top of our list: ${pick}${low}.</li>`;
  }).join("");
  const sale = priced.filter(c => c.was_cents > c.price_cents).map(c => [c, 1 - c.price_cents / c.was_cents]).filter(([, d]) => d >= 0.05 && d <= 0.75).sort((a, b) => b[1] - a[1])[0];
  const lo = Math.min(...priced.map(c => c.price_cents)), hi = Math.max(...priced.map(c => c.price_cents));
  const median = [...priced].sort((a, b) => a.price_cents - b.price_cents)[Math.floor(priced.length / 2)].price_cents;
  const stores = new Set(priced.map(c => c.merchant)).size;
  return `<section class="budget"><h2 style="font-family:Georgia,serif">Quick picks by budget</h2>
<p>The ${priced.length} gifts below run from ${money(lo)} to ${money(hi)} across ${stores} ${stores === 1 ? "store" : "stores"}, with half of them at ${money(median)} or less.</p>
<ul>${rows}</ul>${sale ? `<p>Biggest markdown right now: <b>${esc(sale[0].title)}</b>, ${Math.round(sale[1] * 100)}% off the retailer's regular price at ${esc(sale[0].merchant)}.</p>` : ""}</section>`;
}
