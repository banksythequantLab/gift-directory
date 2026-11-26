// Stores that approved gift.directory in an affiliate program (Awin publisher 3117877, Banksy AI), each shown on the guides it fits.
// Add a store here only after its program shows it as Joined. Links are Awin deep links, so the sale is tracked to us.
// products: picked from the store's Awin product feed on FEED_DATE (title, price then, image, tracked link). Prices are not refreshed
// automatically, so each card says the date; re-pull the feed to update them.
export const FEED_DATE = "Nov 26, 2026";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const AWIN_PUBLISHER = "3117877";
export const awinLink = (mid, url) => `https://www.awin1.com/cread.php?awinmid=${encodeURIComponent(mid)}&awinaffid=${AWIN_PUBLISHER}&ued=${encodeURIComponent(url)}`;

export const PARTNERS = [
  { name: "The Fidget Company", mid: "126587", url: "https://www.thefidgetcompany.com/", host: "thefidgetcompany.com", joined: "2026-11-25",
    products: [{"title":"The Executive Fidget Set","price":149.98,"image":"https://cdn.shopify.com/s/files/1/0816/5353/0918/files/01_4x3_991d6d8e-bd34-4692-9ff9-5c9e522bc2b7.jpg?v=1792649835","link":"https://www.awin1.com/cread.php?awinmid=126587&awinaffid=3117877&ued=https%3A%2F%2Fthefidgetcompany.com%2Fproducts%2Fthe-executive-fidget-set%3Fvariant%3D49776804495654"},{"title":"The Classic Fidget Set","price":57.99,"image":"https://cdn.shopify.com/s/files/1/0816/5353/0918/files/07_4x3_small_2487a027-ac28-4366-bf1f-77fe96ee11f1.jpg?v=1792652582","link":"https://www.awin1.com/cread.php?awinmid=126587&awinaffid=3117877&ued=https%3A%2F%2Fthefidgetcompany.com%2Fproducts%2Fthe-fidget-set-classic-edition%3Fvariant%3D49776808984870"}],
    what: "Premium metal desk fidget tools made for professionals, for focus and stress relief at work. A desk gift that reads as a grown-up object, not a toy.",
    slugs: ["christmas-gifts-for-lawyers", "gifts-for-attorneys-under-100", "thank-you-gifts-for-your-lawyer", "gifts-for-new-lawyers", "gifts-for-paralegals", "gifts-for-female-lawyers",
      "lawyer-retirement-gifts", "christmas-gifts-for-boss", "gifts-for-male-boss", "gifts-for-female-boss", "group-gifts-for-boss-from-team", "christmas-gifts-for-clients",
      "gifts-for-accountants", "gifts-for-engineers", "home-office-tech-gifts", "tech-gifts-for-men", "stocking-stuffers-for-men"] },
  { name: "Ouros Jewels", mid: "123706", url: "https://ourosjewels.com/", host: "ourosjewels.com", joined: "2026-11-20",
    products: [{"title":"Three Stone Pear Cut Lab Diamond Stud Earrings","price":309,"image":"https://cdn.shopify.com/s/files/1/0527/7669/8040/files/3-Stone-Pear-Diamond-Stud.webp?v=1786007954","link":"https://www.awin1.com/cread.php?awinmid=123706&awinaffid=3117877&ued=https%3A%2F%2Fwww.ourosjewels.com%2Fproducts%2Fthree-pear-diamond-stud-earrings%3Fvariant%3D49662633214256"},{"title":"Old Mine Cushion Lab Diamond Halo Pendant","price":310.25,"image":"https://cdn.shopify.com/s/files/1/0527/7669/8040/files/OMC-Halo-Pendant-1.webp?v=1785844237","link":"https://www.awin1.com/cread.php?awinmid=123706&awinaffid=3117877&ued=https%3A%2F%2Fwww.ourosjewels.com%2Fproducts%2Fold-mine-cushion-cut-diamond-halo-pendant%3Fvariant%3D49828148216112"},{"title":"Classic Round Bezel Lab Diamond Tennis Bracelet","price":429.25,"image":"https://cdn.shopify.com/s/files/1/0527/7669/8040/files/Round-Bezel-Set-Tennis-Bracelet-1.webp?v=1787202275","link":"https://www.awin1.com/cread.php?awinmid=123706&awinaffid=3117877&ued=https%3A%2F%2Fwww.ourosjewels.com%2Fproducts%2Fround-bezel-diamond-bracelet%3Fvariant%3D49984518684976"},{"title":"Old Mine Cushion Cut Solitaire Bracelet","price":255,"image":"https://cdn.shopify.com/s/files/1/0527/7669/8040/files/OMC-Diamond-Solitaire-Bracelet-1.webp?v=1787716644","link":"https://www.awin1.com/cread.php?awinmid=123706&awinaffid=3117877&ued=https%3A%2F%2Fwww.ourosjewels.com%2Fproducts%2Fold-mine-cushion-cut-diamond-solitaire-bracelet%3Fvariant%3D67477441773872"}],
    what: "Lab-grown diamond jewelry, from engagement rings to fine jewelry, with IGI-certified diamonds.",
    slugs: ["1st-anniversary-gifts", "5th-anniversary-gifts", "10th-anniversary-gifts", "15th-anniversary-gifts", "20th-anniversary-gifts", "25th-anniversary-gifts", "30th-anniversary-gifts",
      "40th-anniversary-gifts", "50th-anniversary-gifts", "christmas-gifts-for-wife", "christmas-gifts-for-girlfriend", "valentines-day-gifts-for-her", "valentines-day-gifts-for-wife",
      "30th-birthday-gifts-for-her", "40th-birthday-gifts-for-her", "50th-birthday-gifts-for-her", "60th-birthday-gifts-for-her", "most-unique-gifts-for-her", "10-best-christmas-gifts-for-mom"] },
];

const money = n => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
const productCard = (p, c) => `<div class="card"><img src="${esc(c.image)}" alt="${esc(c.title)}" loading="lazy" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px"><b style="display:block;margin:6px 0 2px">${esc(c.title)}</b><span>${money(c.price)}</span> <span class="muted" style="font-size:.8rem">at ${esc(p.host)}, price ${FEED_DATE}</span><p style="margin:8px 0 0"><a class="btn" rel="sponsored noopener" target="_blank" data-m="${esc(p.host)}" href="${esc(c.link)}">View at ${esc(p.host)}</a></p></div>`;
export const partnersFor = slug => PARTNERS.filter(p => p.slugs.includes(slug));

export function partnerBox(slug) {
  const ps = partnersFor(slug);
  if (!ps.length) return "";
  return `<section class="guide" style="margin:18px 0"><h2 style="font-family:Georgia,serif">Also from stores we work with</h2>
${ps.map(p => `<p style="margin:8px 0 4px"><b>${esc(p.name)}</b> - ${esc(p.what)}</p>${(p.products || []).length ? `<div class="grid">${p.products.map(c => productCard(p, c)).join("")}</div>` : ""}<p style="margin:8px 0 10px"><a class="btn" rel="sponsored noopener" target="_blank" data-m="${esc(p.host)}" href="${esc(awinLink(p.mid, p.url))}">Shop all at ${esc(p.host)}</a></p>`).join("\n")}
<p class="muted" style="font-size:.85rem;margin:0">We have not tested these products. gift.directory earns a commission if you buy through these links, at no extra cost to you.</p></section>`;
}
