// Affiliate partner boxes: right guides only, tracked Awin links, disclosure present.
import { PARTNERS, partnerBox, awinLink } from "../partners.js";
import { PAGES } from "../seo.js";

let passed = 0, failed = 0;
const ok = (n, c, d = "") => { c ? passed++ : (failed++, console.log(`FAIL  ${n}${d ? "  - " + d : ""}`)); };
const slugs = new Set(PAGES.map(p => p.slug));

for (const p of PARTNERS) ok(`${p.name}: every guide exists`, p.slugs.every(s => slugs.has(s)), p.slugs.filter(s => !slugs.has(s)).join(","));
const law = partnerBox("christmas-gifts-for-lawyers");
ok("lawyer guide gets The Fidget Company", law.includes("The Fidget Company") && !law.includes("Ouros"));
ok("link is a tracked Awin deep link", law.includes("awinmid=126587&amp;awinaffid=3117877&amp;ued=https%3A%2F%2Fwww.thefidgetcompany.com%2F"));
ok("links are marked sponsored and counted", law.includes('rel="sponsored noopener"') && law.includes('data-m="thefidgetcompany.com"'));
ok("commission disclosed", law.includes("earns a commission"));
ok("anniversary guide gets Ouros Jewels", partnerBox("25th-anniversary-gifts").includes("Ouros Jewels"));
ok("unrelated guide gets nothing", partnerBox("gifts-for-dog-lovers") === "" && partnerBox("valentines-day-gifts-for-him") === "");
ok("awinLink encodes the target", awinLink("1", "https://x.com/a?b=c") === "https://www.awin1.com/cread.php?awinmid=1&awinaffid=3117877&ued=https%3A%2F%2Fx.com%2Fa%3Fb%3Dc");

console.log(`partners_test: ${passed} passed, ${failed} failed`);
if (failed) process.exitCode = 1;
