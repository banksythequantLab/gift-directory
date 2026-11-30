// Age guides: what children that age tend to enjoy, what to spend, and what to keep away from them, above the picks.
// Written by gift.directory (no named author). Safety lines link to the agency or poison center that says them.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CPSC_BATTERY = "https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Button-Cell-Coin-Battery-Information-Center";
const POISON_TOYS = "https://calpoison.org/node/3253";

const SAFETY = [
  "Check the age label on the box; it reflects safety testing, not only skill.",
  `Toys and gadgets with button or coin batteries should have a screwed-shut battery door. A swallowed button battery needs medical help right away (<a href="${CPSC_BATTERY}" rel="noopener" target="_blank">CPSC</a>).`,
  `Skip loose high-powered magnets and water beads for a child this age, and in any home with a younger sibling: swallowed, they can cause serious internal injuries (<a href="${POISON_TOYS}" rel="noopener" target="_blank">California Poison Control</a>).`,
  "A bike, scooter or skates should come with a helmet that fits.",
];
const BUDGET = "For a classmate's birthday party, many families spend about $15 to $25. Grandparents, aunts and uncles often go higher, and a group of relatives can chip in on one bigger gift.";

export const AGE_NOTES = {
  "gifts-for-5-year-old-girls": {
    title: "What 5-year-olds tend to love",
    meta: "Birthday and Christmas gift ideas for a 5-year-old girl, in stock now: what 5-year-olds love, what to spend, and what to avoid.",
    likes: [
      ["Pretend play", "dress-up clothes, play kitchens, dollhouses and vet or doctor kits. Five is a peak age for acting out stories."],
      ["Making things", "washable markers, sticker books, big-bead jewelry kits, play dough and simple craft sets she can finish in one sitting."],
      ["First real games", "board and card games with short turns and simple rules; cooperative games keep the losing tears down."],
      ["Moving", "a balance bike or first pedal bike, a scooter, jump rope or a mini trampoline."],
      ["Books", "picture books to read together and very easy readers she can start to sound out."],
    ],
    faq: [
      { q: "What do 5-year-old girls like?", a: "Most 5-year-olds are deep into pretend play, art and making things, and active play. Dress-up sets, dollhouses, craft kits, easy board games and a bike or scooter are reliable choices. Her own interests (animals, a favorite show, building) matter more than what is aimed at girls." },
      { q: "How much should I spend on a birthday gift for a 5-year-old?", a: BUDGET },
      { q: "What is a good last-minute gift for a 5-year-old girl?", a: "An art set or sticker book, a first board game, or a picture book are easy to find in stores and nearly always used. Add a handwritten card." },
    ],
  },
  "gifts-for-6-year-old-boys": {
    title: "What 6-year-olds tend to love",
    meta: "Birthday and Christmas gift ideas for a 6-year-old boy, in stock now: what 6-year-olds love, what to spend, and what to avoid.",
    likes: [
      ["Building", "construction sets, marble runs and model kits sized for small hands. Many 6-year-olds can follow simple picture instructions on their own."],
      ["How things work", "beginner science kits, a magnifier or bug-catching kit, a kids' flashlight or walkie-talkies."],
      ["Games with rules", "first strategy and card games; six is when many kids start to enjoy winning by planning, not only by luck."],
      ["Moving", "a first pedal bike, scooter, ball and goal sets, or a sports gift tied to a team he follows."],
      ["Stories", "early chapter books, comics and audio stories; series keep him reading."],
    ],
    faq: [
      { q: "What do 6-year-old boys like?", a: "Building sets, science and nature kits, games with real rules, and anything active are safe bets at six. A gift tied to what he already loves (dinosaurs, space, a team, a show) beats a generic toy." },
      { q: "How much should I spend on a birthday gift for a 6-year-old?", a: BUDGET },
      { q: "Is a 6-year-old too young for video games or a tablet?", a: "That is a family decision, so for a child who isn't yours, ask the parents first. A physical game, building set or book never needs that conversation." },
    ],
  },
};

export const ageMeta = slug => (AGE_NOTES[slug] || {}).meta || "";
export const ageFaq = slug => (AGE_NOTES[slug] || {}).faq || [];

export function ageNote(slug) {
  const n = AGE_NOTES[slug]; if (!n) return "";
  return `<section class="guide"><h2 style="font-family:Georgia,serif">${esc(n.title)}</h2>
<ul>${n.likes.map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join("")}</ul>
<p><b>What to spend.</b> ${esc(BUDGET)}</p>
<h3>Before you buy</h3><ul>${SAFETY.map(s => `<li>${s}</li>`).join("")}</ul></section>`;
}
