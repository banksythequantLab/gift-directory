// Pinterest pins for gift guides: one 1000x1500 PNG per guide (text design, no product photos) in public/pins/,
// plus public/pins/feed.xml, an RSS feed Pinterest can auto-publish from once gift.directory is claimed.
// Usage (from worker): node scripts/gen_pins.mjs   (reads the live guides, renders with local Chrome headless)
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const ROOT = "https://gift.directory";
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const SLUGS = [
  "last-minute-christmas-gifts", "christmas-gifts-for-dad-who-has-everything", "christmas-gifts-for-mom-who-wants-nothing",
  "stocking-stuffers-for-adults", "stocking-stuffers-for-men", "stocking-stuffers-for-women", "stocking-stuffers-for-kids",
  "stocking-stuffers-for-teens", "secret-santa-gifts-under-25", "white-elephant-gifts-under-30", "christmas-gifts-under-20",
  "christmas-gifts-for-coworkers-under-25", "christmas-gifts-for-teen-boys", "christmas-gifts-for-teen-girls",
  "christmas-gifts-for-boyfriend", "christmas-gifts-for-girlfriend", "christmas-gifts-for-husband", "christmas-gifts-for-wife",
  "christmas-gifts-for-grandparents", "christmas-gifts-for-people-who-are-hard-to-shop-for", "christmas-gifts-for-nurses",
  "law-office-secret-santa-gifts", "christmas-gifts-for-mail-carrier", "christmas-gifts-for-neighbors",
];
const OUT = path.resolve("public/pins");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const unesc = s => String(s).replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const short = (s, n = 46) => { s = unesc(s).replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };

function pinHtml({ title, count, from, items }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}body{width:1000px;height:1500px;background:#fbf6e9;font-family:Georgia,serif;color:#1d2b22;display:flex;flex-direction:column;padding:80px 76px;border:22px solid #1f5135}
.kick{font:700 30px Arial,sans-serif;letter-spacing:.14em;color:#a3261f;text-transform:uppercase}
h1{font-size:${title.length > 38 ? 82 : 96}px;line-height:1.04;margin:26px 0 30px}
.meta{font:600 34px Arial,sans-serif;color:#1f5135;margin-bottom:46px}
ul{list-style:none;padding:0;border-top:3px solid #c9b37e}li{font:400 36px Arial,sans-serif;padding:24px 0 24px 52px;text-indent:-52px;border-bottom:3px solid #c9b37e}
li:before{content:"\\2605";color:#a3261f;display:inline-block;width:52px;text-indent:0}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end}.brand{font-size:58px;font-weight:700;color:#1f5135}
.cta{font:700 32px Arial,sans-serif;background:#a3261f;color:#fff;padding:20px 30px;border-radius:12px}
</style></head><body><div class="kick">Gift guide · ${new Date().getFullYear()}</div><h1>${esc(title)}</h1>
<div class="meta">${count} picks in stock${from ? ` · from ${esc(from)}` : ""}</div>
<ul>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
<div class="foot"><div class="brand">gift.directory</div><div class="cta">See all ${count} →</div></div></body></html>`;
}

fs.mkdirSync(OUT, { recursive: true });
const tmp = fs.mkdtempSync(path.resolve("..", "..", "tmp_pins-"));   // on D:, never C:
const made = [];
for (const slug of SLUGS) {
  const res = await fetch(`${ROOT}/gifts/${slug}`);
  if (!res.ok) { console.log("skip", slug, res.status); continue; }
  const html = await res.text();
  const h1 = (html.match(/<h1[^>]*>([^<]+)<\/h1>/) || [])[1];
  const count = Number((html.match(/(\d+) gifts in stock now/) || [])[1] || 0);
  const titles = [...html.matchAll(/<article class="card gift">[\s\S]*?<h3>([^<]+)<\/h3>/g)].map(m => short(m[1]));
  const prices = [...html.matchAll(/<div class="price">\$([\d,.]+)/g)].map(m => Number(m[1].replace(/,/g, ""))).filter(n => n > 0);
  const meta = unesc((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  if (!h1 || count < 5 || titles.length < 4) { console.log("skip", slug, "thin"); continue; }
  const from = prices.length ? "$" + Math.floor(Math.min(...prices)) : "";
  const items = [...new Set(titles)].slice(0, 5);
  const f = path.join(tmp, slug + ".html");
  fs.writeFileSync(f, pinHtml({ title: unesc(h1), count, from, items }));
  const png = path.join(OUT, slug + ".png");
  // Own profile folder, so a Chrome that is already open doesn't take the call over.
  execFileSync(CHROME, ["--headless=new", `--user-data-dir=${path.join(tmp, "profile")}`, "--no-first-run", "--disable-gpu", `--screenshot=${png}`, "--window-size=1000,1500", "file:///" + f.replace(/\\/g, "/")], { stdio: "ignore" });
  if (!fs.existsSync(png)) { console.log("no image for", slug); continue; }
  made.push({ slug, title: unesc(h1), count, from, meta });
  console.log("pin", slug, count, from);
}
fs.rmSync(tmp, { recursive: true, force: true });

const now = Date.now();
const items = made.map((p, i) => `<item><title>${esc(p.title)} (${p.count} picks in stock)</title><link>${ROOT}/gifts/${p.slug}</link><guid isPermaLink="false">pin-${p.slug}-v1</guid>
<description>${esc(p.meta || `${p.count} ${p.title.toLowerCase()} in stock now${p.from ? `, from ${p.from}` : ""}.`)}</description><pubDate>${new Date(now - i * 60000).toUTCString()}</pubDate>
<enclosure url="${ROOT}/pins/${p.slug}.png" type="image/png" length="${fs.statSync(path.join(OUT, p.slug + ".png")).size}"/><media:content url="${ROOT}/pins/${p.slug}.png" medium="image" type="image/png" width="1000" height="1500"/></item>`).join("\n");
fs.writeFileSync(path.join(OUT, "feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>gift.directory gift guides</title><link>${ROOT}/gifts</link>
<description>Gift guides with picks that are in stock now.</description><lastBuildDate>${new Date(now).toUTCString()}</lastBuildDate>
${items}
</channel></rss>
`);
console.log(`done: ${made.length} pins, feed at /pins/feed.xml`);
