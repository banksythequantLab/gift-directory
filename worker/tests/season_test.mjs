// "This season": the right groups for the date, and no links to guides that are not listed.
import { seasonGroups, seasonBox, shipBox } from "../season.js";

let passed = 0, failed = 0;
const ok = (n, c, d = "") => { c ? passed++ : (failed++, console.log(`FAIL  ${n}${d ? "  - " + d : ""}`)); };
const at = s => Date.parse(s), titles = ms => seasonGroups(ms).map(g => g.title.split(" (")[0]);

ok("Nov 20: Thanksgiving, Black Friday, Hanukkah, Christmas", JSON.stringify(titles(at("2026-11-20T17:00:00Z"))) === JSON.stringify(["Thanksgiving", "Black Friday", "Hanukkah", "Christmas"]), JSON.stringify(titles(at("2026-11-20T17:00:00Z"))));
ok("Thanksgiving group carries the date", seasonGroups(at("2026-11-20T17:00:00Z"))[0].title.includes("November 26"));
ok("Nov 27: Thanksgiving gone, Black Friday still on", !titles(at("2026-11-27T17:00:00Z")).includes("Thanksgiving") && titles(at("2026-11-27T17:00:00Z")).includes("Black Friday"));
ok("Cyber Monday still shows Black Friday", titles(at("2026-11-30T17:00:00Z")).includes("Black Friday"));
ok("Dec 1: Black Friday gone", !titles(at("2026-12-01T17:00:00Z")).includes("Black Friday"));
ok("Dec 13: Hanukkah gone, last-minute added", !titles(at("2026-12-13T17:00:00Z")).includes("Hanukkah") && seasonGroups(at("2026-12-13T17:00:00Z")).find(g => g.title === "Christmas").links.some(l => l[0].includes("last-minute")));
{ const xl = ms => seasonGroups(ms).find(g => g.title === "Christmas").links.map(l => l[0]);
  ok("Dec 14: no him/her/certificate links yet", !xl(at("2026-12-14T17:00:00Z")).some(h => /for-him|certificate/.test(h)));
  ok("Dec 15: him, her, coworkers, subscription, certificate", ["last-minute-gifts-for-him", "last-minute-gifts-for-her", "last-minute-gifts-for-coworkers", "subscription-gifts", "/printable-gift-certificate"].every(s => xl(at("2026-12-15T17:00:00Z")).some(h => h.endsWith(s))));
  ok("certificate link survives the listed filter", seasonBox(at("2026-12-20T17:00:00Z"), new Set()).includes("/printable-gift-certificate")); }
ok("Dec 26: nothing", seasonGroups(at("2026-12-26T17:00:00Z")).length === 0 && seasonBox(at("2026-12-26T17:00:00Z")) === "");
ok("July: nothing", seasonGroups(at("2026-07-04T17:00:00Z")).length === 0);
ok("Nov 1 late evening ET is still Nov 1", titles(at("2026-11-02T03:00:00Z")).includes("Christmas"));
const box = seasonBox(at("2026-11-20T17:00:00Z"), new Set(["what-to-bring-to-thanksgiving-not-food"]));
ok("unlisted guides are left out", box.includes("what-to-bring-to-thanksgiving-not-food") && !box.includes("friendsgiving-host-gifts") && !box.includes("eight-nights"));
ok("non-guide pages stay", box.includes('href="/black-friday"') && box.includes('href="/christmas-shipping-deadlines"'));
ok("a group with no listed guides drops out", !box.includes("<b>Hanukkah</b>"));

// Order-by box on guides
ok("ship box: Dec 8 says order by Dec. 14", shipBox(1796749200000, "gifts-for-dad").includes("Dec. 14"));
ok("ship box: Dec 16 says standard is almost over", shipBox(1797440400000, "gifts-for-dad").includes("almost over"));
ok("ship box: Dec 20 says fast shipping", shipBox(1797786000000, "gifts-for-dad").includes("fast shipping"));
ok("ship box: Dec 24 points to last-minute gifts", shipBox(1798131600000, "gifts-for-dad").includes("last-minute-christmas-gifts"));
ok("ship box: empty after Christmas", shipBox(1798304400000, "gifts-for-dad") === "");
ok("ship box: empty in November", shipBox(1795194000000, "gifts-for-dad") === "");
ok("ship box: empty on Hanukkah guides", shipBox(1796749200000, "hanukkah-gifts-for-kids") === "");
ok("ship box: empty in a year without dates", shipBox(Date.UTC(2027, 11, 8, 17), "gifts-for-dad") === "");
ok("ship box: 11:30 pm ET Dec 14 is still Dec 14", shipBox(Date.UTC(2026, 11, 15, 4, 30), "x").includes("Dec. 14</b> for standard"));

console.log(`season_test: ${passed} passed, ${failed} failed`);
if (failed) process.exitCode = 1;
