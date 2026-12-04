// Age guides carry their notes and questions; other guides are unchanged.
import { ageNote, ageFaq, AGE_NOTES } from "../agenotes.js";
import { PAGES } from "../seo.js";
let passed = 0, failed = 0;
const ok = (n, c, d = "") => { c ? passed++ : (failed++, console.log(`FAIL  ${n}${d ? "  - " + d : ""}`)); };
const slugs = new Set(PAGES.map(p => p.slug));
ok("every age note belongs to a real guide", Object.keys(AGE_NOTES).every(k => slugs.has(k)));
const g = ageNote("gifts-for-5-year-old-girls");
ok("5-year-old girls: likes, budget and safety", g.includes("Pretend play") && g.includes("$15 to $25") && g.includes("cpsc.gov") && g.includes("calpoison.org"));
ok("6-year-old boys: its own list", ageNote("gifts-for-6-year-old-boys").includes("Building") && !ageNote("gifts-for-6-year-old-boys").includes("Pretend play"));
ok("questions match what people search", ageFaq("gifts-for-5-year-old-girls")[0].q === "What do 5-year-old girls like?");
ok("other guides get nothing", ageNote("gifts-for-dog-lovers") === "" && ageFaq("gifts-for-dog-lovers").length === 0);
const teen = ageNote("gifts-for-15-year-old-boys");
ok("teen guide: teen budget and tips, no toddler safety list", teen.includes("$25 to $75") && teen.includes("gift receipt") && !teen.includes("cpsc.gov"));
ok("unique gifts: its own sections", ageNote("most-unique-gifts").includes("How to make any gift feel unique") && ageNote("most-unique-gifts").includes("Unique does not have to mean expensive"));
ok("sweet 16 question present", ageFaq("gifts-for-16-year-old-girls").some(f => f.q === "What is a good sweet 16 gift?"));
console.log(`agenotes_test: ${passed} passed, ${failed} failed`);
if (failed) process.exitCode = 1;
