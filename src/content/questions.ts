// What the owners still need to confirm. Shown at /confirm (never indexed) and linked from
// every dashed "Confirm" tag while the site is in review mode. When an answer comes in:
// update the content file it affects, then delete the question here.

export type Question = {
  id: string;
  ask: string;
  /** What the site currently assumes, and where that came from. */
  assumed: string;
  /** Which file to change when the answer comes in. */
  file: string;
};

export const questions = [
  {
    id: "hours",
    ask: "Are these the real hours: Thursday and Friday 4 to 8 PM, Sunday 3 to 7 PM, Saturday private events only, closed Monday to Wednesday?",
    assumed: "The Instagram bio and Yelp, which agreed in November 2026, and the handwritten sign on the door in an undated photo. The old site, Visit Atascadero and two directories each show something different.",
    file: "src/content/hours.ts",
  },
  {
    id: "taps",
    ask: "What is on the twelve taps right now, and how do you want to keep the list current: a tap-list tool, the POS, or a shared sheet?",
    assumed: "Twelve sample drinks picked from your public TapHunter listing. They are real drinks but not today's list.",
    file: "src/content/drinks.ts",
  },
  {
    id: "seltzer-line",
    ask: "Is \"Colony Cabana\" the name of the seltzer line, and should the site use it?",
    assumed: "Untappd lists the seltzers under that name. The site uses it as a heading only.",
    file: "src/content/drinks.ts",
  },
  {
    id: "lead-seltzer",
    ask: "Is Purple Reign the seltzer you lead with, and is purple the right lead color for the site?",
    assumed: "Shane's call in December 2026. Purple sits in the middle of the seltzer band and behind the home page's seltzer section. No source says it is your best seller, and the site does not claim that.",
    file: "src/content/drinks.ts",
  },
  {
    id: "process",
    ask: "Are the seltzers still fermented on fruit with no back-sweetening?",
    assumed: "A 2020 New Times article described them that way. ABVs now run from 6.0% to 8.5%.",
    file: "src/content/drinks.ts",
  },
  {
    id: "flavors",
    ask: "Which color is each seltzer in the glass? A photo of each pour, with its name, settles this.",
    assumed: "Red, orange, yellow, berry, coral, purple and the pale uncolored pour were tuned to your photos. Which seltzer gets which color is still a guess from its name. Beer shades were set from each beer's style.",
    file: "src/content/drinks.ts and design/tokens.json",
  },
  {
    id: "house-rules",
    ask: "Dogs, kids, outside food: yes, no, or with conditions? Is there a kitchen or a food partner?",
    assumed: "Nothing. These rows are blank on the Visit page.",
    file: "src/content/amenities.ts",
  },
  {
    id: "restroom",
    ask: "Is the restroom step-free, as well as the parking and entrance?",
    assumed: "A directory listing says the parking and entrance are wheelchair accessible. Nothing about the restroom.",
    file: "src/content/amenities.ts",
  },
  {
    id: "private-events",
    ask: "Private events: is Saturday always private? Group size, what is included, cost, lead time, and the best way to reach you?",
    assumed: "The Instagram bio says Saturdays are private events, booked by message.",
    file: "src/content/booking.ts",
  },
  {
    id: "to-go",
    ask: "Do you sell cans or growlers to go? Do you want prices by the glass on the site?",
    assumed: "Photos show Postconventional Pilsner in 16 oz cans and seltzer in purple cans, with no dates. The site shows no prices and no to-go until you say what is for sale now.",
    file: "src/content/drinks.ts",
  },
  {
    id: "accounts",
    ask: "Who else is pouring Colony Mash right now?",
    assumed: "Nothing is shown. A public tap listing had Ancient Owl Beer Garden in San Luis Obispo.",
    file: "src/content/elsewhere.ts",
  },
  {
    id: "story",
    ask: "Is the story page right, and would you rather it be in your own words?",
    assumed: "A short draft written from public facts: how you met, the build, the 2020 opening.",
    file: "src/content/story.ts",
  },
  {
    id: "brand-files",
    ask: "Can you send the logo as a vector file (SVG, AI or PDF), and the can and label art?",
    assumed: "The mark is traced to vector from a 447-pixel JPEG: sharp at any size, but not your original. The marble is drawn new in the manner of the Pilsner can and is not your can art. Titles are set in Cinzel, an open typeface near the logo's lettering and not the same.",
    file: "public/images/mark-*.svg, public/images/marble-01-*.webp, design/tokens.json (cm-mark) and src/app/icon.png",
  },
  {
    id: "contact",
    ask: "Which phone, email and domain should the site use? Does someone answer the phone during open hours?",
    assumed: "(805) 460-7225, colonymashbrewing@gmail.com and colonymashbrewing.com, from public listings. The Pilsner can says ColonyMash.com.",
    file: "src/content/site.ts",
  },
  {
    id: "photos",
    ask: "Are the photos on the site yours to use, and can you send the original files?",
    assumed: "Four photos are in place from files Shane supplied. Erik's selfie is cleared. The storefront photo also appears on Visit SLO CAL's listing, and the row of seltzers is a soft crop of a screenshot.",
    file: "src/content/photos.ts",
  },

  {
    id: "pickup-products",
    ask: "Which flavors can customers buy as SINGLE CANS, 6-PACKS, or KEGS? Confirm actual can volume, whether six-packs are offered, available keg sizes, deposits, prices, stock, and whether pickup can be prepaid. May customers mix single cans across flavors?",
    assumed: "V2 permits an email availability inquiry for any historical release. It does not claim the product is packaged or in stock; no online purchase is enabled.",
    file: "src/content/drinks.ts; src/app/order/page.tsx; src/components/PickupPlanner.tsx",
  },
  {
    id: "pickup-operations",
    ask: "What pickup windows, lead times, ID checks, keg handling, deposits, returns, payment methods, and order cancellation/refund rules should apply? Who receives and fulfills pickup requests?",
    assumed: "A customer can email an availability request. This is not an accepted order and no payment is collected.",
    file: "src/components/PickupPlanner.tsx; future POS integration",
  },
  {
    id: "delivery-slo",
    ask: "Confirm SLO County delivery for MORE THAN 2 kegs (minimum 3), not 2+. Is every SLO County address included? What are the fees, lead time, cutoff, vehicle and staffing limits, and legal restrictions?",
    assumed: "Proposed threshold is 3+ kegs; strictly unconfirmed and displayed as proposed only.",
    file: "src/lib/commerce.ts; src/components/PickupPlanner.tsx",
  },
  {
    id: "delivery-regional",
    ask: "Confirm delivery with 5 or more kegs within 150 miles. From which origin is the 150-mile distance measured? Road mileage or straight line? What fees, lead times, service boundaries, return policies and legal restrictions apply?",
    assumed: "Proposed 5+ keg minimum, up to 150 miles; not an active service. No address validation is implemented.",
    file: "src/lib/commerce.ts; src/components/PickupPlanner.tsx",
  },
  {
    id: "pos",
    ask: "Which POS does the brewery use? Can we connect catalog, prices, real inventory, online payment, pickup orders, refunds, and staff notifications? Which merchant and licensing approvals are needed?",
    assumed: "None chosen or connected; V2 email inquiries are not purchases.",
    file: "future POS, inventory and checkout integration",
  },
  {
    id: "sms-consent",
    ask: "Do you want SMS release alerts, back-on-tap alerts, and pickup notifications? Which provider, age verification, opt-in/STOP language, message frequency, and privacy policy should be approved?",
    assumed: "The updates page is a disabled signup preview and does not collect telephone numbers or subscriptions.",
    file: "src/app/updates/page.tsx; src/components/UpdatesPreview.tsx",
  },

  {
    id: "portal-operations",
    ask: "For an actual operations system: who should have admin access, which current POS and inventory systems are used, and which staff manage stock, purchasing, production and merchant requests?",
    assumed: "The /portal demo is client-side and public; all numbers, users, recipes and orders are fictitious. Real roles, server-side auth, MFA and permissioned storage are unimplemented.",
    file: "src/components/portal/; docs/PORTAL_DEMO.md",
  },
  {
    id: "portal-recipes",
    ask: "Can Erik provide authoritative product recipes, batch yields, ingredients/units, actual stock counts, lead times, suppliers, safety-stock rules, and expected receipt dates?",
    assumed: "Forecasts use invented demonstration recipes and unit conversions to illustrate how reorder alerts would function, not actual brewery formulations.",
    file: "src/content/portal-demo.ts; src/lib/portal-forecast.ts",
  },
  {
    id: "portal-trade",
    ask: "What B2B buyer types, licensing checks, eligible regions, merchant-specific price lists, tax treatment, credit terms, pack sizes, wholesale order approval and delivery permissions are required?",
    assumed: "The trade portal uses a publicly visible fake sample account and creates browser-only simulated requests; no legal trade authorization or real customer order exists.",
    file: "src/components/portal/TradePortal.tsx; docs/PORTAL_DEMO.md",
  },
  {
    id: "pack-size",
    ask: "Are your packs four cans or six, and what size are the cans and kegs you sell wholesale?",
    assumed: "The portal just says \"packs\". Volume math counts a pack as six 16 oz cans and a keg as a half barrel. Nothing public confirms either.",
    file: "src/content/portal-demo.ts (demoPackVolumes, packLabels)",
  },
  {
    id: "samples",
    ask: "How do you want to handle sample and staff-demo requests from wholesale accounts: who approves them, and what limits do you follow?",
    assumed: "The portal lets an account ask and staff approve or decline, and keeps the list as a record. California's ABC Rule 52 limits samples to licensees and requires a record of them. The exact limits have not been checked for your license.",
    file: "src/lib/staff-requests.ts; src/components/portal/admin/RequestsPanel.tsx",
  },
] as const satisfies readonly Question[];

export type QuestionId = (typeof questions)[number]["id"];
