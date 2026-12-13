// About, Contact, Privacy, Terms for gift.directory. Plain server-rendered pages (AdSense reviewers and
// crawlers read them). Operator: Banksy AI LLC. Draft for the owner's legal review.
import { shell } from "./seo.js";

const UPDATED = "November 19, 2026";
const CONTACT = "hello@gift.directory";
const h1 = t => `<h1 style="font-family:Georgia,serif;margin:6px 0 10px">${t}</h1>`;
const sec = (t, ...ps) => `<h2 style="font-family:Georgia,serif;margin-top:22px">${t}</h2>${ps.map(p => `<p style="max-width:780px">${p}</p>`).join("")}`;

// A seasonal page served like the others. USPS dates are from usps.com/holiday/holiday-shipping-dates.htm (read Nov 11, 2026);
// UPS and FedEx air dates are their published 2026 last days to ship for delivery by Dec. 24 (UPS holiday calendar, FedEx
// 2026 Peak Last Day to Ship chart, as republished by ShipStation Oct 21, 2026; checked Nov 19, 2026; re-checked Dec 13, 2026 against usps.com, CBS News Dec 7 and FedEx's chart). Ground depends on distance.
const td = "padding:8px 12px;border-bottom:1px solid #e5e7eb;text-align:left";
const UPS_ROWS = [["UPS Ground", "Depends on distance: check ups.com/ctc"], ["UPS 3 Day Select", "Monday, Dec. 21"], ["UPS 2nd Day Air", "Tuesday, Dec. 22"], ["UPS Next Day Air", "Wednesday, Dec. 23"]];
const FEDEX_ROWS = [["FedEx Ground Economy", "Tuesday, Dec. 15"], ["FedEx Ground / Home Delivery, 5-day transit", "Thursday, Dec. 17"], ["FedEx Ground / Home Delivery, 4-day transit", "Friday, Dec. 18"], ["FedEx Ground / Home Delivery, 3-day transit", "Monday, Dec. 21"], ["FedEx Express Saver", "Monday, Dec. 21"], ["FedEx 2Day", "Tuesday, Dec. 22"], ["FedEx Standard, Priority and First Overnight", "Wednesday, Dec. 23"]];
const shipTable = (rows, head = "Ship by") => `<table style="border-collapse:collapse;max-width:560px;width:100%"><thead><tr><th style="${td}">Service</th><th style="${td}">${head}</th></tr></thead><tbody>${rows.map(([a, b]) => `<tr><td style="${td}">${a}</td><td style="${td}"><b>${b}</b></td></tr>`).join("")}</tbody></table>`;
const SHIP_ROWS = [["USPS Ground Advantage", "Thursday, Dec. 17"], ["First-Class Mail (cards and letters)", "Thursday, Dec. 17"], ["Priority Mail", "Friday, Dec. 18"], ["Priority Mail Express", "Saturday, Dec. 19"]];
export const LEGAL = {
  "christmas-shipping-deadlines": { title: "Last day to ship for Christmas 2026: USPS, UPS and FedEx deadlines", meta: "Last day to ship for Christmas 2026: USPS Dec. 17-19, UPS Dec. 21-23, FedEx Dec. 15-23, by service, plus when to order personalized gifts.",
    body: h1("Christmas shipping deadlines 2026") + `<p class="muted">Checked December 13, 2026</p>` +
      `<p style="max-width:780px">Gifts you find on gift.directory are sold and shipped by the retailer, and each retailer sets its own order-by date. The date that counts is the delivery estimate on the retailer's product page or at checkout. The carrier dates below are the last days a package can be <i>shipped</i>, so order a few days before them: most stores need one to three days to pack an order.</p>` +
      `<h2 style="font-family:Georgia,serif;margin-top:22px">USPS send-by dates</h2><p style="max-width:780px">The Postal Service's recommended dates for expected delivery before December 25, within the lower 48 states:</p>
<table style="border-collapse:collapse;max-width:560px;width:100%"><thead><tr><th style="${td}">Service</th><th style="${td}">Send by</th></tr></thead><tbody>${SHIP_ROWS.map(([a, b]) => `<tr><td style="${td}">${a}</td><td style="${td}"><b>${b}</b></td></tr>`).join("")}</tbody></table>
<p class="muted" style="max-width:780px;font-size:.9rem">Source: <a href="https://www.usps.com/holiday/holiday-shipping-dates.htm" rel="noopener">USPS 2026 holiday shipping dates</a>. Alaska and Hawaii have earlier dates. Actual delivery can vary.</p>` +
      `<h2 style="font-family:Georgia,serif;margin-top:22px">UPS last days to ship</h2><p style="max-width:780px">For delivery by Thursday, December 24, within the U.S.:</p>${shipTable(UPS_ROWS)}
<p class="muted" style="max-width:780px;font-size:.9rem">Source: <a href="https://www.ups.com/us/en/support/shipping-support/shipping-services/holiday-shipping-schedule" rel="noopener">UPS holiday schedule</a>. UPS has no Ground pickup on December 24 and is closed on December 25.</p>
<h2 style="font-family:Georgia,serif;margin-top:22px">FedEx last days to ship</h2><p style="max-width:780px">For delivery by Thursday, December 24, within the U.S.:</p>${shipTable(FEDEX_ROWS)}
<p class="muted" style="max-width:780px;font-size:.9rem">Source: <a href="https://www.fedex.com/content/dam/fedex/us-united-states/services/2026_Peak_Last_Day_to_ship.pdf" rel="noopener">FedEx 2026 last days to ship</a>. Ground and Home Delivery packages going one or two days' distance can leave later; FedEx's chart has those dates. Ground shipping times depend on distance, so a package crossing the country needs to leave several days earlier than one going across town.</p>` +
      sec("Order earlier for these",
        "<b>Personalized and made-to-order gifts</b> (engraving, monograms, custom prints): add at least a week. They are made after you order.",
        "<b>Group gifts</b>: the gift is ordered after everyone has chipped in, so start the group gift early and set a date for people to pay.",
        "<b>Furniture and oversized items</b> ship by freight and can take two weeks or more.") +
      sec("If you're cutting it close", "Choose a retailer with store pickup, pay for faster shipping at checkout, or see our <a href=\"/gifts/last-minute-christmas-gifts\">last-minute Christmas gifts</a>. For more ideas by person and budget, browse the <a href=\"/gifts\">gift guides</a>.") },
  about: { title: "About gift.directory", meta: "gift.directory helps people find real, in-stock gifts with AI and give them together with PayPal. Anyone can launch a niche gift store in minutes.",
    body: h1("About gift.directory") +
      `<p style="max-width:780px">gift.directory helps people find a good gift fast, and give it together. Every page shows real products that are in stock right now at well-known retailers, with live prices. An AI asks a few quick questions between the products and moves the best matches to the front, with a short reason for each.</p>` +
      sec("Why we built it", "Thanking someone usually ends with an hour of scrolling and a round of payment requests. We wanted a place that knows who you're shopping for, shows real products from the first second, and lets a group chip in without one person fronting the money.") +
      sec("How it works",
        "<b>Real products only.</b> Products, prices and links come from Channel3's catalog of retailers. The AI can only choose from what the catalog returns, so it never makes up a product or a price.",
        "<b>Who writes the guides.</b> The short introductions, product reasons and FAQs on gift guides are written by an AI model from the retailers' own listings, under the rules on our <a href=\"/how-we-pick\">How we pick gifts</a> page. Picks signed Derek's Picks are written by Derek himself, about things he actually buys or uses.",
        "<b>Group gifts.</b> Anyone can start a group gift on a product and share one link. Each person pays their share with PayPal, straight to the organizer's PayPal account. gift.directory never holds the money.",
        "<b>Niche stores.</b> Anyone can launch a gift store for their people, such as nurses, golfers or a law firm, at <i>yourname</i>.gift.directory. The AI drafts the store and the owner edits it; stores run on a PayPal subscription.") +
      sec("Who runs it", "gift.directory is operated by Banksy AI LLC and was founded by Derek Soltis, a New York attorney. The first store, Lawyer Gifts, came out of years of watching clients and colleagues try to say thank you. Questions, corrections and partnership requests go to our <a href=\"/contact\">contact page</a>.") +
      sec("How we make money", "Store owners pay a monthly subscription. When you buy through a retailer link, we may earn a commission at no extra cost to you. Gift-guide pages may show an advertisement at the bottom of the page. As an Amazon Associate we earn from qualifying purchases.") },
  "printable-gift-certificate": { title: "Free printable gift certificate: fill in and print | gift.directory", meta: "Free printable gift certificate for last-minute gifts: type who it is for, what the gift is and a message, then print it. No sign-up.",
    body: h1("Free printable gift certificate") + `<p class="muted" style="max-width:780px">For a gift that has not arrived yet, an experience, a promise or a homemade "coupon". Fill it in, check the preview, and print. Nothing you type leaves your browser.</p>
<style>
.gc-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;max-width:780px;margin:14px 0}
.gc-form label{font-size:.85rem;color:#374151}.gc-form input,.gc-form textarea{width:100%;padding:8px;border:1px solid #c9c9c9;border-radius:6px;font:inherit}
.gc-cert{max-width:780px;aspect-ratio:1.6;border:10px double #1f5135;background:#fbf6e9;padding:28px 36px;text-align:center;font-family:Georgia,serif;color:#1d2b22;display:flex;flex-direction:column;justify-content:center;gap:10px;margin:18px 0}
.gc-cert .k{font:700 .9rem Arial,sans-serif;letter-spacing:.2em;color:#a3261f;text-transform:uppercase}.gc-cert .t{font-size:2.3rem;font-weight:700}
.gc-cert .g{font-size:1.5rem}.gc-cert .m{font-style:italic;max-width:85%;margin:0 auto}.gc-cert .row{display:flex;justify-content:space-around;font-size:1.05rem}
@media print{body *{visibility:hidden}.gc-cert,.gc-cert *{visibility:visible}.gc-cert{position:fixed;left:0;top:0;width:100%;max-width:none;margin:0}}
</style>
<div class="gc-form">
<div><label for="gc-to">To</label><input id="gc-to" maxlength="60" placeholder="Mom"></div>
<div><label for="gc-from">From</label><input id="gc-from" maxlength="60" placeholder="Sam"></div>
<div><label for="gc-gift">The gift</label><input id="gc-gift" maxlength="90" placeholder="A cooking class for two"></div>
<div><label for="gc-when">Good for / valid until (optional)</label><input id="gc-when" maxlength="60" placeholder="Any Saturday in January"></div>
<div style="grid-column:1/-1"><label for="gc-msg">Message (optional)</label><textarea id="gc-msg" rows="2" maxlength="200" placeholder="Merry Christmas! Your gift is on its way."></textarea></div>
</div>
<div class="gc-cert" id="gc-cert"><div class="k">Gift certificate</div><div class="t">This entitles <span id="o-to">Mom</span> to</div>
<div class="g" id="o-gift">A cooking class for two</div><div class="m" id="o-msg">Merry Christmas! Your gift is on its way.</div>
<div class="row"><span>From: <b id="o-from">Sam</b></span><span id="o-when-wrap">Good for: <b id="o-when">Any Saturday in January</b></span></div></div>
<p><button class="btn" type="button" onclick="window.print()">Print the certificate</button></p>
<script>(function(){var f={to:"Mom",from:"Sam",gift:"A cooking class for two",when:"Any Saturday in January",msg:"Merry Christmas! Your gift is on its way."};
Object.keys(f).forEach(function(k){var i=document.getElementById("gc-"+k),o=document.getElementById("o-"+k);i.addEventListener("input",function(){o.textContent=i.value||f[k];
if(k==="when")document.getElementById("o-when-wrap").style.visibility=i.value||!i.dataset.t?"visible":"hidden";i.dataset.t="1";});});})();</script>
` + sec("Ideas for what to put on it",
      "An experience you will do together: a dinner, a class, a concert or a day trip. A gift that is still in the mail: name it and add 'on its way'. A promise of your time: babysitting, a home-cooked meal, help with a project.",
      "Want something to buy instead? See <a href=\"/gifts/last-minute-christmas-gifts\">last-minute Christmas gifts</a>, <a href=\"/gifts/subscription-gifts\">subscription gifts</a> and the <a href=\"/christmas-shipping-deadlines\">Christmas shipping deadlines</a>.") },
  "how-we-pick": { title: "How we pick gifts - gift.directory", meta: "How every gift.directory guide is built: real in-stock products, a plan of gift kinds, AI-written reasons from the listings, and how we make money.",
    body: h1("How we pick gifts") +
      "<p style=\"max-width:780px\">Every gift guide on gift.directory is built the same way, and every guide says so in a short \"How we chose\" note. This page explains the steps in full, including what we do not do.</p>" +
      sec("1. We plan the guide before we look at products", "Each guide starts with who the gift is for, the occasion, a budget, and a short list of the kinds of gift that suit that person: for a new lawyer, say, a briefcase, a pen, a desk organizer and a coffee mug. Planning the kinds first keeps a guide from filling up with whatever happens to be on sale.") +
      sec("2. We only show real products that are in stock", "Products, prices and links come from retailer catalogs (through Channel3) and from retailers we work with directly. Nothing on a guide is made up: if a retailer does not list it, it does not appear. A guide that cannot find enough in-stock gifts is kept out of search results until it can.") +
      sec("3. We remove things that are not really gifts", "Bulk packs, refills and office supplies are filtered out before anything else happens.") +
      sec("4. An AI model sorts what is left and writes the reasons", "It picks a first choice and a runner-up for each kind of gift and writes a two-sentence reason for each, using only the product's own listing. It is told not to invent features, compare quality, or claim one product is better than another. We say this on every guide because readers should know how the words were written.") +
      sec("5. We keep prices and stock fresh", "Each guide is rechecked against the retailers about every two weeks. A product only appears on the <a href=\"/sales\">Sales</a> page if the retailer itself shows it below its regular price, by 10 to 60 percent, and the price was checked in the last two days.") +
      sec("What we do not do", "We have not handled or tested these products, and we do not publish ratings, because we have none of our own.") +
      sec("Derek's Picks", "Some guides open with Derek's Picks: things the site's founder actually buys or uses, in his own words. Those are the only personal recommendations on the site.") +
      sec("How we make money", "When you buy through a retailer link, including Amazon, we may earn a commission at no extra cost to you. As an Amazon Associate we earn from qualifying purchases. Some pages show an advertisement, clearly marked.") +
      "<p style=\"max-width:780px\">Questions or a correction? <a href=\"/contact\">Contact us</a>. See also <a href=\"/about\">About gift.directory</a>.</p>" },
  contact: { title: "Contact gift.directory", meta: "How to reach gift.directory about stores, group gifts, the gift guides, or partnerships.",
    body: h1("Contact us") +
      `<p style="max-width:780px">Email <a href="mailto:${CONTACT}">${CONTACT}</a>. We read everything and usually answer within two business days.</p>` +
      sec("Before you write",
        "<b>An order from a retailer</b> (shipping, returns, a wrong item): the retailer you bought from handles the order. Their contact details are on their site and in your order confirmation.",
        "<b>A group-gift payment</b>: contributions go straight to the organizer's PayPal account. For a refund, ask the organizer. For a problem with a payment itself, PayPal's Resolution Center can help.",
        "<b>Your store or subscription</b>: log in at <a href=\"/admin\">gift.directory/admin</a> with the PayPal account that pays for the store. You can cancel the subscription any time in PayPal.") },
  privacy: { title: "Privacy Policy — gift.directory", meta: "What gift.directory collects, how it is used, cookies, advertising, and your choices.",
    body: h1("Privacy Policy") + `<p class="muted">Last updated ${UPDATED}</p>` +
      `<p style="max-width:780px">This policy explains what Banksy AI LLC ("we") collects when you use gift.directory, its stores (*.gift.directory) and related addresses, and what we do with it.</p>` +
      sec("What we collect",
        "<b>What you type to find a gift</b>: the occasion, who it's for, budget and interests. We use it to search for products and pick suggestions, and keep it to improve results. Please don't type sensitive personal information into these fields.",
        "<b>Group gifts</b>: the organizer's name and PayPal email, the gift chosen, and each contributor's name (unless they choose to hide it), message and amount. Names and messages appear on the group-gift page for anyone with the link. The organizer's email is never shown publicly.",
        "<b>Gift registries</b>: the registry's name, date, the owner's name and (optionally) PayPal email, the gifts on it, and the names guests give when they mark a gift as bought (shown only to the owner). If a guest asks for a reminder, we keep their email only until we send that one reminder a week before the date (sent through Cloudflare), then delete it; every reminder has an unsubscribe link that deletes it immediately.",
    "<b>Clicks to stores</b>: when you follow a link from one of our pages to a store, we add one to a daily count for that page and that store. The count has no cookie, no IP address and nothing else about you.",
    "<b>Weekly sales email</b>: if you ask for it, we keep your email address and send you a link to confirm it. Once you confirm, we send one email each Friday (through Cloudflare). Every issue has a one-click link that stops the emails and deletes your address. If you never confirm, we delete the address after a week.",
    "<b>Price-drop emails</b>: if you ask us to email you when a product's price drops, we keep your email address and which product you chose. We send one email if the price falls by 5% or more (sent through Cloudflare) and delete your address from that watch when we send it. If the price never drops, we delete it after 90 days.",
        "<b>Shop orders</b>: when you buy from the gift.directory shop, we keep what you ordered (including any text you chose and any photo you uploaded), the shipping name and address, your email for the receipt, and the PayPal reference. We send the order and address to our print partner Printful, which makes and ships it. A photo you upload for a photo product is stored only so it can be printed: it is deleted after 30 days if you don't order, and kept for up to one year after an order so a damaged item can be reprinted, then deleted. Printful receives the photo to print it. To have a photo deleted sooner, write to us with your order number.",
        "<b>Stores</b>: the owner's email, store settings and PayPal subscription details. When you log in with PayPal, PayPal tells us your verified email address(es), name and PayPal account ID. We never receive your PayPal password.",
        "<b>Payments</b> are handled by PayPal. We receive confirmation of a payment (amount, status and a PayPal reference), never your card or bank details. PayPal's own privacy statement applies to what you give PayPal.",
        "<b>Technical data</b>: like most sites, our hosting provider (Cloudflare) processes IP addresses and request details to deliver and protect the site.") +
      sec("Cookies",
        "We use a small number of cookies: a login cookie for store owners, and on test addresses a cookie remembering which store you picked. Store owners' browsers may also keep a private link to manage their store or group gift.",
        "<b>Advertising.</b> Gift-guide pages may show ads from Google AdSense. Google and its partners use cookies to serve ads based on your visits to this and other websites. You can opt out of personalized advertising at <a href=\"https://adssettings.google.com\" rel=\"nofollow\">Google Ads Settings</a> or <a href=\"https://www.aboutads.info/choices/\" rel=\"nofollow\">aboutads.info</a>. Learn more in <a href=\"https://policies.google.com/technologies/partner-sites\" rel=\"nofollow\">how Google uses information from sites that use its services</a>.") +
      sec("Retailer links and commissions", "Product links go to the retailer's own site, where their privacy policy applies. Some links are tracked so we can earn a commission when you buy; the retailer or our product-data partner (Channel3) may set their own cookies for that.") +
      sec("Who we share with", "We share data only as needed to run the service: PayPal (payments, subscriptions, login), Cloudflare (hosting, database and email), Printful (making and shipping shop orders), Channel3 (product search, which receives search terms but not your name or email), and our AI provider (which receives the gift details you type, to suggest products). We don't sell your personal information.") +
      sec("How long we keep it", "We keep group-gift and store records while they are active and for a reasonable period afterwards for records and disputes. Login sessions expire after 14 days. You can ask us to delete your information at any time.") +
      sec("Your choices", `Email <a href="mailto:${CONTACT}">${CONTACT}</a> to see, correct or delete your information. Depending on where you live, you may have additional rights under local law, and we will honor them.`) +
      sec("Children", "gift.directory is not directed to children under 13, and we don't knowingly collect their information.") +
      sec("Changes", "If we change this policy, we'll update the date above. Significant changes will be noted on the site.") },
  terms: { title: "Terms of Use — gift.directory", meta: "The terms for using gift.directory, its stores, gift guides and group gifts.",
    body: h1("Terms of Use") + `<p class="muted">Last updated ${UPDATED}</p>` +
      `<p style="max-width:780px">These terms apply to gift.directory, its stores and related addresses, operated by Banksy AI LLC. By using the site you agree to them.</p>` +
      sec("We're not the seller", "gift.directory shows products sold by other retailers. When you buy, you buy from that retailer, on its terms. Prices, stock and details come from retailers through Channel3 and can change or be wrong; the retailer's site is what counts. AI suggestions and reasons are recommendations only.") +
      sec("Group gifts", "An organizer starts a group gift and receives contributions directly in their PayPal account. The organizer is responsible for using the money for the gift, ordering it, and refunding contributors if the gift doesn't happen. gift.directory does not hold, transfer or guarantee these funds. PayPal's terms apply to every payment.") +
      sec("Stores and subscriptions", "Store owners pay a monthly subscription through PayPal and may cancel at any time in PayPal; the store goes offline when the subscription ends. Owners are responsible for their store's name, content and curation, and must not use a store for anything unlawful, misleading, or infringing on others' rights. We may suspend stores that do.") +
      "<!--shop-->" +
      sec("Commissions and ads", "We may earn a commission when you buy through a retailer link, and some pages may show advertisements. This doesn't change the price you pay.") +
      sec("No warranty", "The site is provided as is. To the fullest extent the law allows, Banksy AI LLC is not liable for indirect or consequential losses, or for products, retailers, payments between users, or third-party services.") +
      sec("Governing law", "These terms are governed by the laws of the State of New York.") +
      sec("Contact", `Questions: <a href="mailto:${CONTACT}">${CONTACT}</a>.`) },
};
// The shop's terms appear only once the shop is public (SHOP_PUBLIC=1). Draft for the owner's legal review.
export const SHOP_TERMS = sec("The gift.directory shop",
  "Items in the gift.directory shop are the exception to the section above: Banksy AI LLC is the seller. Each item is made to order and shipped by our print partner, Printful, to US addresses only. Prices are in US dollars; shipping is shown before you pay, and sales tax is added where we collect it (currently New Jersey). Payment is through PayPal.",
  "<b>Your text and photos.</b> You are responsible for the words and photos you ask us to print. Only upload photos you took or have the right to use, and only of people who are happy to be on the item. Don't submit anything unlawful, hateful, or sexually explicit, or that uses someone else's trademark, logo, or copyrighted work. We may decline an order we won't print and refund it in full. We print what the preview shows, so please check spelling and names before you pay.",
  "<b>Changes and cancellations.</b> Write to us right away if you need to change or cancel an order. Once it has gone into production we can't change or cancel it.",
  `<b>Returns and problems.</b> Because each item is made for you, we don't accept returns or exchanges for a change of mind, a size you chose, or text you typed. If an item arrives damaged, defective, or misprinted, or never arrives, email <a href=\"mailto:${CONTACT}\">${CONTACT}</a> within 30 days of delivery (or of the estimated delivery date) with your order number and a photo, and we'll reprint it or refund you.`,
  "<b>Delivery.</b> Delivery dates are estimates from Printful and the carrier, not guarantees. A gift message, if you add one, is printed on the packing slip.");
export const LEGAL_SLUGS = Object.keys(LEGAL);
// signup: the weekly-email form, added at the end of the page (the worker passes it only for pages that should carry it).
export function renderLegal(slug, { shop = false, signup = "" } = {}) {
  const p = LEGAL[slug];
  return p ? shell(p.title, p.meta, `https://gift.directory/${slug}`, p.body.replace("<!--shop-->", shop ? SHOP_TERMS : "") + signup) : null;
}
