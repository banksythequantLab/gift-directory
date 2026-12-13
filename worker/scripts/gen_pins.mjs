// Pinterest pins for gift guides: 1000x1500 PNGs (text design, no product photos) in public/pins/, one RSS feed per
// Pinterest board. Pinterest auto-publishes each feed (gift.directory is claimed on the gift.directory Pinterest account).
// Weekly refresh: a guide whose pin is 7+ days old gets a new pin (new image name + new guid) with that day's picks, so
// boards keep getting fresh pins. public/pins/state.json remembers each guide's current pin.
// Usage (from worker): node scripts/gen_pins.mjs [--all]   (--all rebuilds every pin now). Then: npx wrangler deploy
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = "https://gift.directory";
const CHROME = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
const OUT = path.resolve("public/pins"), STATE = path.join(OUT, "state.json");
const WEEK_MS = 7 * 86400e3, MAX_PER_BOARD = 60, FORCE = process.argv.includes("--all");
// Last-minute guides go first on the Christmas board, with their own header line on the pin.
const LASTMIN = ["last-minute-gifts-for-him", "last-minute-gifts-for-her", "last-minute-gifts-for-coworkers", "subscription-gifts"];
const CHRISTMAS = [
  ...LASTMIN, "last-minute-christmas-gifts", "christmas-gifts-for-dad-who-has-everything", "christmas-gifts-for-mom-who-wants-nothing",
  "stocking-stuffers-for-adults", "stocking-stuffers-for-men", "stocking-stuffers-for-women", "stocking-stuffers-for-kids",
  "stocking-stuffers-for-teens", "secret-santa-gifts-under-25", "white-elephant-gifts-under-30", "christmas-gifts-under-20",
  "christmas-gifts-for-coworkers-under-25", "christmas-gifts-for-teen-boys", "christmas-gifts-for-teen-girls",
  "christmas-gifts-for-boyfriend", "christmas-gifts-for-girlfriend", "christmas-gifts-for-husband", "christmas-gifts-for-wife",
  "christmas-gifts-for-grandparents", "christmas-gifts-for-people-who-are-hard-to-shop-for", "christmas-gifts-for-nurses",
  "law-office-secret-santa-gifts", "christmas-gifts-for-mail-carrier", "christmas-gifts-for-neighbors",
];
// Board key, Pinterest board name, feed file, and which guides go on it (first match wins; Christmas list first).
const SKIP = /anniversary|hanukkah|halloween|easter|mother-?s-day|father-?s-day|graduation|wedding|baby-shower|bridal|retirement|birthday|housewarming|sympathy|get-well|thanksgiving|friendsgiving|new-years|doctor-who/;
const BOARDS = [
  { key: "christmas", board: "Christmas Gift Ideas 2026", feed: "feed.xml", test: s => CHRISTMAS.includes(s) || /christmas/.test(s) },
  // Valentine's board: its feed is connected in Pinterest on Dec 26, when Christmas searches drop off.
  { key: "valentine", board: "Valentine's Day Gift Ideas", feed: "valentine.xml", test: s => /valentine|galentine|long-distance/.test(s) },
  { key: "stocking", board: "Stocking Stuffers", feed: "stocking.xml", test: s => /stocking/.test(s) },
  { key: "santa", board: "Secret Santa & White Elephant", feed: "santa.xml", test: s => /secret-santa|white-elephant|gag-gifts|coworker/.test(s) },
  { key: "jobs", board: "Gifts by Profession", feed: "jobs.xml", test: s => /nurse|lawyer|attorney|paralegal|teacher|doctor|emt|mail-carrier|boss|employee|client|police|firefighter|coach|babysitter|dentist|pharmac|\bvet|pilot|engineer|accountant|realtor|chef|hairstylist|therapist|professor|soldier|lifeguard|truck-driver|law-student|nursing-student|bar-exam/.test(s) },
  { key: "kids", board: "Gifts for Kids & Teens", feed: "kids.xml", test: s => /kids|teen|tween|toddler|year-old|baby|boys|girls|college-student/.test(s) },
  { key: "him", board: "Gifts for Him & Her", feed: "him-her.xml", test: s => /for-him|men\b|husband|boyfriend|dad|father|brother|grandpa|guys|for-her|wife|girlfriend|mom|mother|sister|grandma|daughter/.test(s) },
  { key: "hobby", board: "Gifts by Hobby", feed: "hobby.xml", test: s => /gifts-for-|lovers|fans|players|gamers|-gifts$/.test(s) },
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const unesc = s => String(s).replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const short = (s, n = 46) => { s = unesc(s).replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; };

function pinHtml({ title, count, from, items, kick = `Gift guide · ${new Date().getFullYear()}`, c = { main: "#1f5135", accent: "#a3261f", bg: "#fbf6e9" } }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}body{width:1000px;height:1500px;background:${c.bg};font-family:Georgia,serif;color:#1d2b22;display:flex;flex-direction:column;padding:80px 76px;border:22px solid ${c.main}}
.kick{font:700 30px Arial,sans-serif;letter-spacing:.14em;color:${c.accent};text-transform:uppercase}
h1{font-size:${title.length > 38 ? 82 : 96}px;line-height:1.04;margin:26px 0 30px}
.meta{font:600 34px Arial,sans-serif;color:${c.main};margin-bottom:46px}
ul{list-style:none;padding:0;border-top:3px solid #c9b37e}li{font:400 36px Arial,sans-serif;padding:24px 0 24px 52px;text-indent:-52px;border-bottom:3px solid #c9b37e}
li:before{content:"\\2605";color:${c.accent};display:inline-block;width:52px;text-indent:0}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end}.brand{font-size:58px;font-weight:700;color:${c.main}}
.cta{font:700 32px Arial,sans-serif;background:${c.accent};color:#fff;padding:20px 30px;border-radius:12px}
</style></head><body><div class="kick">${esc(kick)}</div><h1>${esc(title)}</h1>
<div class="meta">${count} picks in stock${from ? ` · from ${esc(from)}` : ""}</div>
<ul>${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
<div class="foot"><div class="brand">gift.directory</div><div class="cta">See all ${count} →</div></div></body></html>`;
}

// Which guides exist, and which board each goes on.
const sitemap = await (await fetch(`${ROOT}/sitemap.xml`)).text();
const slugs = [...sitemap.matchAll(/<loc>https:\/\/gift\.directory\/gifts\/([a-z0-9-]+)<\/loc>/g)].map(m => m[1]);
const byBoard = Object.fromEntries(BOARDS.map(b => [b.key, []]));
for (const s of [...CHRISTMAS, ...slugs.filter(s => !CHRISTMAS.includes(s))]) {
  if (SKIP.test(s) && !CHRISTMAS.includes(s)) continue;
  const b = BOARDS.find(b => b.test(s));
  if (b && byBoard[b.key].length < MAX_PER_BOARD && !byBoard[b.key].includes(s)) byBoard[b.key].push(s);
}

fs.mkdirSync(OUT, { recursive: true });
// First run of this version: the 24 Christmas pins already published as "<slug>.png" with guid "pin-<slug>-v1".
let state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : {};
if (!fs.existsSync(STATE)) for (const s of CHRISTMAS) if (fs.existsSync(path.join(OUT, s + ".png"))) state[s] = { ver: "v1", img: s + ".png", at: Date.parse("2026-12-09T20:30:00Z") };

const tmp = fs.mkdtempSync(path.resolve("..", "..", "tmp_pins-"));   // on D:, never C:
const now = Date.now(), today = new Date(now).toISOString().slice(0, 10).replace(/-/g, "");
let made = 0, kept = 0, skipped = 0;
for (const b of BOARDS) for (const slug of byBoard[b.key]) {
  const cur = state[slug];
  // A guide that moved to another board gets a new pin (new guid), so Pinterest posts it there.
  const moved = cur && cur.board && cur.board !== b.key;
  if (cur && !FORCE && !moved && now - cur.at < WEEK_MS && fs.existsSync(path.join(OUT, cur.img))) { kept++; continue; }
  const res = await fetch(`${ROOT}/gifts/${slug}`);
  if (!res.ok) { skipped++; continue; }
  const html = await res.text();
  const h1 = (html.match(/<h1[^>]*>([^<]+)<\/h1>/) || [])[1];
  const count = Number((html.match(/(\d+) gifts in stock now/) || [])[1] || 0);
  const titles = [...new Set([...html.matchAll(/<article class="card gift">[\s\S]*?<h3>([^<]+)<\/h3>/g)].map(m => short(m[1])))];
  const prices = [...html.matchAll(/<div class="price">\$([\d,.]+)/g)].map(m => Number(m[1].replace(/,/g, ""))).filter(n => n > 0);
  const meta = unesc((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  if (!h1 || count < 5 || titles.length < 4) { skipped++; continue; }
  // Each refresh leads with different picks, so the new pin is not a copy of last week's.
  const rot = cur ? (Math.floor(now / WEEK_MS) % titles.length) : 0;
  const items = [...titles.slice(rot), ...titles.slice(0, rot)].slice(0, 5);
  const from = prices.length ? "$" + Math.floor(Math.min(...prices)) : "";
  const ver = cur ? today : "v1", img = `${slug}-${ver}.png`;
  const f = path.join(tmp, slug + ".html");
  // Valentine's pins made in the fall or winter are for the coming February.
  const d = new Date(now), vYear = d.getFullYear() + (d.getMonth() >= 2 ? 1 : 0);
  fs.writeFileSync(f, pinHtml({ title: unesc(h1), count, from, items, ...(b.key === "valentine" ? { kick: `Valentine's Day · ${vYear}`, c: { main: "#8e1b3a", accent: "#c2185b", bg: "#fff4f6" } } : LASTMIN.includes(slug) ? { kick: `Last-minute gifts · ${d.getFullYear()}` } : {}) }));
  // Own profile folder, so a Chrome that is already open doesn't take the call over.
  execFileSync(CHROME, ["--headless=new", `--user-data-dir=${path.join(tmp, "profile")}`, "--no-first-run", "--disable-gpu", `--screenshot=${path.join(OUT, img)}`, "--window-size=1000,1500", "file:///" + f.replace(/\\/g, "/")], { stdio: "ignore" });
  if (!fs.existsSync(path.join(OUT, img))) { console.log("no image for", slug); skipped++; continue; }
  if (cur && cur.img !== img) fs.rmSync(path.join(OUT, cur.img), { force: true });   // Pinterest keeps its own copy of the old one
  state[slug] = { ver, img, at: now, title: unesc(h1), count, from, meta, board: b.key };
  made++;
}
fs.rmSync(tmp, { recursive: true, force: true });
// Older pins made before state kept titles: fill those in from the live page once.
for (const [slug, st] of Object.entries(state)) if (!st.title) {
  const html = await (await fetch(`${ROOT}/gifts/${slug}`)).text();
  st.title = unesc((html.match(/<h1[^>]*>([^<]+)<\/h1>/) || [])[1] || slug);
  st.count = Number((html.match(/(\d+) gifts in stock now/) || [])[1] || 0);
  st.meta = unesc((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
}
fs.writeFileSync(STATE, JSON.stringify(state, null, 1));

// One feed per board, newest pins first.
for (const b of BOARDS) {
  const list = byBoard[b.key].filter(s => state[s] && fs.existsSync(path.join(OUT, state[s].img))).sort((x, y) => state[y].at - state[x].at);
  const items = list.map((s, i) => { const p = state[s];
    return `<item><title>${esc(p.title)} (${p.count} picks in stock)</title><link>${ROOT}/gifts/${s}</link><guid isPermaLink="false">pin-${s}-${p.ver}</guid>
<description>${esc(p.meta || `${p.count} ${p.title.toLowerCase()} in stock now.`)}</description><pubDate>${new Date(p.at - i * 60000).toUTCString()}</pubDate>
<enclosure url="${ROOT}/pins/${p.img}" type="image/png" length="${fs.statSync(path.join(OUT, p.img)).size}"/><media:content url="${ROOT}/pins/${p.img}" medium="image" type="image/png" width="1000" height="1500"/></item>`; }).join("\n");
  fs.writeFileSync(path.join(OUT, b.feed), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>${esc(b.board)} | gift.directory</title><link>${ROOT}/gifts</link>
<description>Gift guides with picks that are in stock now.</description><lastBuildDate>${new Date(now).toUTCString()}</lastBuildDate>
${items}
</channel></rss>
`);
  console.log(`${b.feed.padEnd(13)} ${String(list.length).padStart(3)} pins  -> board "${b.board}"`);
}
console.log(`made ${made}, kept ${kept}, skipped ${skipped}`);
