// "This season": the guides that match the next few weeks, for the home page and the guides hub.
// Each group has a window in US Eastern dates; a guide link is shown only when `listed` (a Set of built slugs) has it.
import { blackFridayDates } from "./deals.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// First and last full day of Hanukkah (it begins the evening before the first date). Add a year before it runs out.
const HANUKKAH = { 2026: [12, 5, 12, 12], 2027: [12, 25, 1, 1], 2028: [12, 13, 12, 20] };
const ymd = (y, m, d) => y * 10000 + m * 100 + d;

export function seasonGroups(nowMs = Date.now()) {
  const et = new Date(new Date(nowMs).toLocaleString("en-US", { timeZone: "America/New_York" }));
  const y = et.getFullYear(), today = ymd(y, et.getMonth() + 1, et.getDate());
  const bf = blackFridayDates(y), thanksDay = Number(bf.thanksgiving.match(/(\d+)$/)[1]);
  const cm = new Date(Date.UTC(y, 10, thanksDay + 4)), cyberDay = ymd(y, cm.getUTCMonth() + 1, cm.getUTCDate());
  const h = HANUKKAH[y], groups = [];
  if (today >= ymd(y, 11, 1) && today <= ymd(y, 11, thanksDay))
    groups.push({ title: `Thanksgiving (${bf.thanksgiving})`, links: [
      ["/gifts/what-to-bring-to-thanksgiving-not-food", "What to bring when you're told not to bring food"],
      ["/gifts/thanksgiving-hostess-gifts-under-25", "Thanksgiving hostess gifts under $25"],
      ["/gifts/friendsgiving-host-gifts", "Friendsgiving host gifts"]] });
  if (today >= ymd(y, 11, 13) && today <= cyberDay)
    groups.push({ title: `Black Friday (${bf.blackFriday}) and Cyber Monday`, links: [
      ["/black-friday", "Black Friday gift deals, price-checked"],
      ["/gifts/black-friday-gift-ideas", "Black Friday gift ideas"],
      ["/gifts/cyber-monday-gift-ideas", "Cyber Monday gift ideas"]] });
  if (h && today >= ymd(y, 11, 13) && today <= ymd(h[2] === 1 ? y + 1 : y, h[2], h[3]))
    groups.push({ title: "Hanukkah", links: [
      ["/gifts/eight-nights-of-hanukkah-gifts", "Eight nights of Hanukkah gifts"],
      ["/gifts/hanukkah-gifts-for-adults", "Hanukkah gifts for adults"],
      ["/gifts/hanukkah-gifts-for-kids", "Hanukkah gifts for kids"],
      ["/gifts/hanukkah-hostess-gifts", "Hanukkah hostess gifts"]] });
  if (today >= ymd(y, 11, 1) && today <= ymd(y, 12, 24))
    groups.push({ title: "Christmas", links: [
      ["/christmas-shipping-deadlines", "Christmas shipping deadlines: when to order"],
      ...(today >= ymd(y, 12, 12) ? [["/gifts/last-minute-christmas-gifts", "Last-minute Christmas gifts"]] : []),
      ...(today >= ymd(y, 12, 15) ? [
        ["/gifts/last-minute-gifts-for-him", "Last-minute gifts for him"],
        ["/gifts/last-minute-gifts-for-her", "Last-minute gifts for her"],
        ["/gifts/last-minute-gifts-for-coworkers", "Last-minute gifts for coworkers"],
        ["/gifts/subscription-gifts", "Subscription gifts (nothing to ship)"],
        ["/printable-gift-certificate", "Print a free gift certificate"]] : []),
      ["/gifts/what-to-bring-to-christmas-dinner-not-food", "What to bring to Christmas dinner (not food)"],
      ["/gifts/christmas-hostess-gifts-under-25", "Christmas hostess gifts under $25"],
      ["/gifts/christmas-eve-box-ideas", "Christmas Eve box ideas"],
      ["/gifts/long-distance-christmas-gifts", "Long-distance gifts that ship to them"],
      ["/gifts/first-christmas-together-gifts", "First Christmas together"],
      ["/gifts/experience-gifts-for-christmas", "Experience gifts"],
      ["/gifts/christmas-gifts-for-best-friend", "Gifts for your best friend"],
      ["/gifts/christmas-gifts-for-lawyers", "Christmas gifts for lawyers"],
      ["/gifts/secret-santa-gifts-under-25", "Secret Santa gifts under $25"],
      ["/gifts/white-elephant-gifts-under-30", "White elephant gifts under $30"],
      ["/gifts/stocking-stuffers-for-adults", "Stocking stuffers for adults"],
      ["/gifts/christmas-gifts-under-20", "Christmas gifts under $20"],
      ["/gifts/christmas-gifts-for-dad-who-has-everything", "For the dad who has everything"],
      ["/gifts/christmas-gifts-for-mom-who-wants-nothing", "For the mom who wants nothing"]] });
  return groups;
}

// listed: Set of guide slugs that are built and listed; links to other guides are left out.
export function seasonBox(nowMs = Date.now(), listed = null) {
  const keep = ([href]) => !href.startsWith("/gifts/") || !listed || listed.has(href.slice(7));
  const groups = seasonGroups(nowMs).map(g => ({ ...g, links: g.links.filter(keep) })).filter(g => g.links.length);
  if (!groups.length) return "";
  return `<section class="season" style="margin:18px 0"><h2 class="hh" style="font-family:Georgia,serif">This season</h2>
${groups.map(g => `<p style="margin:10px 0 4px"><b>${esc(g.title)}</b></p><nav class="rel" aria-label="${esc(g.title)}">${g.links.map(([href, t]) => `<a href="${esc(href)}">${esc(t)}</a>`).join("")}</nav>`).join("\n")}</section>`;
}

// "Order by" box for guide pages, Dec 1-24. Carrier last-ship dates are the ones on /christmas-shipping-deadlines
// (USPS, UPS, FedEx 2026, checked Nov 19, 2026); stores need a day or two to send an order, so ordering comes first.
// Add a year (and update that page) before it runs out; with no dates for the year the box is empty.
const SHIP_PHASES = {
  2026: [
    [1, 14, "Ordering for Christmas?", "Order by about <b>Dec. 14</b> for standard shipping. Stores' last days to ship by ground are Dec. 15-18, and most need a day or two to send your order. Check the \"arrives by\" date at checkout."],
    [15, 18, "Standard shipping is almost over", "Ground cutoffs run Dec. 15-18. For anything you order now, choose 2-day or faster shipping and check that checkout shows arrival by Dec. 24."],
    [19, 22, "Choose fast shipping now", "Two-day services ship until <b>Dec. 22</b> and overnight until <b>Dec. 23</b>. Only order where checkout shows arrival by Dec. 24."],
    [23, 24, "Too late for most shipping", "Look for same-day delivery or in-store pickup, or give a gift card or an experience instead (<a href=\"/printable-gift-certificate\">print a free gift certificate</a>). <a href=\"/gifts/last-minute-christmas-gifts\">Last-minute Christmas gifts &rarr;</a>"],
  ],
};
export function shipBox(nowMs = Date.now(), slug = "") {
  if (/hanukkah/.test(slug)) return "";
  const et = new Date(new Date(nowMs).toLocaleString("en-US", { timeZone: "America/New_York" }));
  if (et.getMonth() !== 11) return "";
  const day = et.getDate(), phase = (SHIP_PHASES[et.getFullYear()] || []).find(([a, b]) => day >= a && day <= b);
  if (!phase) return "";
  return `<aside class="shipbox" style="border:1px solid #c9b37e;background:#fbf6e9;border-radius:8px;padding:10px 14px;margin:0 0 14px;max-width:780px"><b>${phase[2]}</b> ${phase[3]} <a href="/christmas-shipping-deadlines">All shipping deadlines &rarr;</a></aside>`;
}
