// Sends gift.directory's changed pages to IndexNow (Bing and the other IndexNow engines) from this machine,
// because IndexNow often turns the Cloudflare worker away with 429.
// Usage (from worker): node scripts/indexnow-push.mjs [--all] [--hours=26]
// The build token is read from ~/.gd_build_token (same as rebuild.mjs). The IndexNow key is public (served at /<key>.txt).
import { readFileSync, appendFileSync } from "fs";
import { homedir } from "os";
const KEY = "cdbf5866d78ab29c85ad2021cc135597", HOST = "gift.directory";
const args = process.argv.slice(2), all = args.includes("--all");
const hours = Number((args.find(a => a.startsWith("--hours=")) || "").slice(8)) || 26;
const token = readFileSync(homedir() + "/.gd_build_token", "utf8").trim().replace(/^[A-Z_]+=/, "");
const log = line => { console.log(line); try { appendFileSync(homedir() + "/indexnow-push.log", new Date().toISOString() + " " + line + "\n"); } catch {} };
const r = await fetch("https://gift.directory/api/seo/indexnow", { method: "POST", headers: { "x-build-token": token, "content-type": "application/json" }, body: JSON.stringify({ listOnly: true, all, hours }) });
const j = await r.json().catch(() => ({}));
const urls = Array.isArray(j.urls) ? [...new Set(j.urls)].filter(u => u.startsWith(`https://${HOST}/`)) : [];
if (!urls.length) { log(`no urls (status ${r.status})`); process.exitCode = r.ok ? 0 : 1; }
const body = JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls });
let status = 0, done = !urls.length;
for (const ep of done ? [] : ["https://api.indexnow.org/indexnow", "https://www.bing.com/indexnow"]) {
  status = (await fetch(ep, { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body })).status;
  if (status === 200 || status === 202) { log(`sent ${urls.length} urls via ${ep}: ${status}`); done = true; break; }
}
if (!done) { log(`failed ${urls.length} urls: ${status}`); process.exitCode = 1; }
