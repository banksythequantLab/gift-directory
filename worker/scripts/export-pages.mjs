// Writes the guide list (no product data) to a JSON file for offline note-writing.
import { PAGES } from "../seo.js";
import { writeFileSync } from "node:fs";
const out = PAGES.map(p => ({ slug: p.slug, keyword: p.keyword, recipient: p.recipient, occasion: p.occasion, topic: p.topic,
  budget: p.budget_cents / 100, notes: p.notes || "", team: !!p.team, anniversary: p.anniversary || null }));
writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log(out.length, "pages;", out.filter(p => p.team).length, "team pages;", Object.entries(out.reduce((m, p) => (m[p.topic] = (m[p.topic] || 0) + 1, m), {})).map(e => e.join(":")).join(" "));
