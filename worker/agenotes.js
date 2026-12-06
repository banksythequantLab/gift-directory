// Age guides: what children that age tend to enjoy, what to spend, and what to keep away from them, above the picks.
// Written by gift.directory (no named author). Safety lines link to the agency or poison center that says them.
import { AGE_LIKES } from "./agegen.js";
import { TOPIC_NOTES } from "./topicnotes.js";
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

const TEEN_BUDGET = "For a teen you know well, many families spend $25 to $75; for a friend's party or a gift exchange, $15 to $30 is common. A gift card in that range is a safe fallback, and a group of relatives can go in together on one bigger item.";
const TEEN_TIPS = [
  "Ask a parent or sibling about sizes, the game console or phone they use, and what they already own; teens notice a near miss.",
  "For clothing, shoes and tech, a gift receipt matters more than at any other age.",
  "Something tied to what they do (a sport, an instrument, a game, a creator they follow) beats something generic made for teens.",
  "Gift cards are not a cop-out at this age: many teens would rather choose. Pair one with a small physical item so there is something to open.",
];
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
  "gifts-for-15-year-old-boys": {
    title: "What 15-year-olds tend to want",
    meta: "Gift ideas for a 15-year-old boy, in stock now: what teens actually use, what to spend, and how to avoid a miss.",
    budget: TEEN_BUDGET, tips: TEEN_TIPS, tipsTitle: "Before you buy",
    likes: [
      ["Gaming", "gift cards for his platform, a headset, controller or a desk light setup; ask which console or PC before buying hardware."],
      ["Sports and training", "gear for the sport he plays, team merchandise, or recovery tools like a massage gun or foam roller."],
      ["Getting around and independence", "a good backpack, a wallet, earbuds, a phone stand or portable charger."],
      ["Building and making", "model kits, LEGO Technic, electronics or coding kits, a first tool set."],
      ["Food", "snack boxes, hot sauce sets or a cookbook for teens who cook; fifteen-year-olds are always hungry."],
    ],
    faq: [
      { q: "What do 15-year-old boys want for gifts?", a: "Most 15-year-olds want things tied to what they already spend time on: gaming, a sport, music or friends. Gift cards for their gaming platform, earbuds, sports gear and team merchandise are reliable. Ask a parent what he uses before buying tech." },
      { q: "How much should I spend on a gift for a 15-year-old?", a: TEEN_BUDGET },
      { q: "Is a gift card a good gift for a teenage boy?", a: "Yes. Many teens prefer choosing for themselves, especially for games, clothes and food. Pick the store or platform he actually uses, and add something small to open." },
    ],
  },
  "gifts-for-16-year-old-girls": {
    title: "What 16-year-olds tend to want",
    meta: "Gift ideas for a 16-year-old girl, in stock now: what teens actually use, what to spend, and how to avoid a miss.",
    budget: TEEN_BUDGET, tips: TEEN_TIPS, tipsTitle: "Before you buy",
    likes: [
      ["Her own space", "a vanity mirror with lights, string or LED lights, a cozy throw, a small plant or a room speaker."],
      ["Beauty and self-care", "skincare sets, a hair tool, lip products or a bath set; ask what she already uses, since teens are particular about brands."],
      ["Getting around", "a good tote or crossbody bag, a wallet, earbuds, a phone case or a portable charger. Sixteen often means a first driver's license, so car accessories fit too."],
      ["Making and keeping memories", "an instant camera and film, a photo printer, a journal or a scrapbook kit."],
      ["Experiences", "concert or event tickets, a class, or a day out with friends; many 16-year-olds value these more than things."],
    ],
    faq: [
      { q: "What do 16-year-old girls want for gifts?", a: "Things for her room, self-care, music and getting around are reliable at 16: LED lights, skincare she already uses, earbuds, a good bag, an instant camera, or tickets to something with friends. If she just got her license, car accessories are a good fit." },
      { q: "How much should I spend on a gift for a 16-year-old?", a: TEEN_BUDGET },
      { q: "What is a good sweet 16 gift?", a: "Something that marks the milestone: a piece of jewelry, a keepsake with her name or birth date, an experience with friends, or something for her first car. A card with a note about who she is becoming means as much as the gift." },
    ],
  },
  "most-unique-gifts": {
    title: "What makes a gift feel unique",
    meta: "Unique gift ideas that are in stock now, plus a quick way to make any gift feel one of a kind.",
    budget: "Unique does not have to mean expensive. A $20 gift that fits one person exactly lands better than a $200 gift that could be for anyone.", budgetTitle: "What to spend",
    tipsTitle: "How to make any gift feel unique",
    tips: [
      "Start from one specific thing about them: a place they love, an inside joke, a hobby they just picked up.",
      "Personalize it: a name, a date, a map of a place that matters, or a photo.",
      "Pick something they would not buy themselves: a nicer version of a thing they use every day, or a small luxury.",
      "Add a short note saying why you chose it. That turns an ordinary item into a one-off.",
    ],
    likes: [
      ["Personalized", "engraved, monogrammed or custom-printed items, star or city maps, custom portraits."],
      ["Made by hand", "small-batch and handmade pieces from independent makers."],
      ["Experiences", "classes, tastings, tickets or a subscription to something they love."],
      ["Clever and useful", "well-designed gadgets and tools that solve one everyday annoyance."],
      ["Conversation pieces", "odd, funny or beautiful objects people ask about when they see them."],
    ],
    faq: [
      { q: "What is a unique gift idea?", a: "A unique gift is one that fits one person and no one else: something personalized, handmade, tied to a memory or hobby, or an experience. The picks on this page are in stock now; add a note saying why you chose it." },
      { q: "How do I find a unique gift for someone who has everything?", a: "Look for experiences, consumables they would not buy themselves (special food, drink or skincare), a personalized version of something they already use, or a donation in their name to a cause they care about." },
    ],
  },
};

for (const [slug, n] of Object.entries(TOPIC_NOTES)) if (!AGE_NOTES[slug]) AGE_NOTES[slug] = n;
// Every other age guide (gifts-for-N-year-old-boys|girls) gets a generated note from AGE_LIKES; hand-written ones above win.
const OLDER_KID_TIPS = [
  "Check the age label on the box; it reflects safety testing, not only skill.",
  "Ask a parent before giving anything with a screen, an online account or in-app purchases.",
  "A bike, scooter, skateboard or skates should come with a helmet that fits; add pads for skating.",
  "Something tied to what they already love beats a generic toy for the age.",
];
for (const [age, likes] of Object.entries(AGE_LIKES)) for (const who of ["boys", "girls"]) {
  const slug = `gifts-for-${age}-year-old-${who}`; if (AGE_NOTES[slug]) continue;
  const a = Number(age), kid = who === "boys" ? "boy" : "girl", them = who === "boys" ? "him" : "her", teen = a >= 13;
  const top = likes.slice(0, 3).map(([x]) => x.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1");
  AGE_NOTES[slug] = {
    title: `What ${a}-year-olds tend to ${teen ? "want" : "love"}`,
    meta: `${teen ? "Gift ideas" : "Birthday and Christmas gift ideas"} for a ${a}-year-old ${kid}, in stock now: what ${a}-year-olds ${teen ? "actually use" : "love"}, what to spend, and ${teen ? "how to avoid a miss" : "what to avoid"}.`,
    likes,
    ...(teen ? { budget: TEEN_BUDGET, tips: TEEN_TIPS } : a >= 9 ? { tips: OLDER_KID_TIPS } : {}),
    faq: [
      { q: `What do ${a}-year-old ${who} ${teen ? "want for gifts" : "like"}?`, a: `At ${a}, ${top} are reliable directions. What ${who === "boys" ? "he" : "she"} already loves (a sport, a show, an animal, a game) matters more than what is marketed to ${who}; ask a parent if you are not sure.` },
      { q: `How much should I spend on a gift for a ${a}-year-old?`, a: teen ? TEEN_BUDGET : BUDGET },
      { q: `What is a good last-minute gift for a ${a}-year-old ${kid}?`, a: teen ? "A gift card for a store or platform they actually use, paired with something small to open, such as a snack they like or a phone accessory." : `A book in a series ${them === "him" ? "he" : "she"} likes, an art or craft set, or a card game are easy to find in stores and nearly always used. Add a handwritten card.` },
    ],
  };
}

export const ageMeta = slug => (AGE_NOTES[slug] || {}).meta || "";
export const ageFaq = slug => (AGE_NOTES[slug] || {}).faq || [];

export function ageNote(slug) {
  const n = AGE_NOTES[slug]; if (!n) return "";
  return `<section class="guide"><h2 style="font-family:Georgia,serif">${esc(n.title)}</h2>
<ul>${n.likes.map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join("")}</ul>
<p><b>${esc(n.budgetTitle || "What to spend")}.</b> ${esc(n.budget || BUDGET)}</p>
<h3>${esc(n.tipsTitle || "Before you buy")}</h3><ul>${(n.tips ? n.tips.map(esc) : SAFETY).map(s => `<li>${s}</li>`).join("")}</ul></section>`;
}
