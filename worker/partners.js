// Stores that approved gift.directory in an affiliate program (Awin publisher 3117877, Banksy AI), each shown on the guides it fits.
// Add a store here only after its program shows it as Joined. Links are Awin deep links, so the sale is tracked to us.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const AWIN_PUBLISHER = "3117877";
export const awinLink = (mid, url) => `https://www.awin1.com/cread.php?awinmid=${encodeURIComponent(mid)}&awinaffid=${AWIN_PUBLISHER}&ued=${encodeURIComponent(url)}`;

export const PARTNERS = [
  { name: "The Fidget Company", mid: "126587", url: "https://www.thefidgetcompany.com/", host: "thefidgetcompany.com", joined: "2026-11-25",
    what: "Premium metal desk fidget tools made for professionals, for focus and stress relief at work. A desk gift that reads as a grown-up object, not a toy.",
    slugs: ["christmas-gifts-for-lawyers", "gifts-for-attorneys-under-100", "thank-you-gifts-for-your-lawyer", "gifts-for-new-lawyers", "gifts-for-paralegals", "gifts-for-female-lawyers",
      "lawyer-retirement-gifts", "christmas-gifts-for-boss", "gifts-for-male-boss", "gifts-for-female-boss", "group-gifts-for-boss-from-team", "christmas-gifts-for-clients",
      "gifts-for-accountants", "gifts-for-engineers", "home-office-tech-gifts", "tech-gifts-for-men", "stocking-stuffers-for-men"] },
  { name: "Ouros Jewels", mid: "123706", url: "https://ourosjewels.com/", host: "ourosjewels.com", joined: "2026-11-20",
    what: "Lab-grown diamond jewelry, from engagement rings to fine jewelry, with IGI-certified diamonds.",
    slugs: ["1st-anniversary-gifts", "5th-anniversary-gifts", "10th-anniversary-gifts", "15th-anniversary-gifts", "20th-anniversary-gifts", "25th-anniversary-gifts", "30th-anniversary-gifts",
      "40th-anniversary-gifts", "50th-anniversary-gifts", "christmas-gifts-for-wife", "christmas-gifts-for-girlfriend", "valentines-day-gifts-for-her", "valentines-day-gifts-for-wife",
      "30th-birthday-gifts-for-her", "40th-birthday-gifts-for-her", "50th-birthday-gifts-for-her", "60th-birthday-gifts-for-her", "most-unique-gifts-for-her", "10-best-christmas-gifts-for-mom"] },
];

export const partnersFor = slug => PARTNERS.filter(p => p.slugs.includes(slug));

export function partnerBox(slug) {
  const ps = partnersFor(slug);
  if (!ps.length) return "";
  return `<section class="guide" style="margin:18px 0"><h2 style="font-family:Georgia,serif">Also from stores we work with</h2>
${ps.map(p => `<p style="margin:8px 0 4px"><b>${esc(p.name)}</b> - ${esc(p.what)}</p><p style="margin:0 0 10px"><a class="btn" rel="sponsored noopener" target="_blank" data-m="${esc(p.host)}" href="${esc(awinLink(p.mid, p.url))}">Shop at ${esc(p.host)}</a></p>`).join("\n")}
<p class="muted" style="font-size:.85rem;margin:0">We have not tested these products. gift.directory earns a commission if you buy through these links, at no extra cost to you.</p></section>`;
}
