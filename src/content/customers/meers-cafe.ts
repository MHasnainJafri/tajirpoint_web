import type { CustomerStory } from "./types";
import { BRAND_NAME } from "@/lib/config/brand";

// Facts from our own setup notes (Claude Shift/PENDING.md, 14-15 Nov 2026) and
// the live shop on the TP server: Shamsabad, Murree Road, Rawalpindi near
// Maryam Hall; order website meers-cafe.tajirpoint.com in the fast food style;
// delivery and pickup, cash on delivery, free delivery within 2 km by road;
// six own 80 mm print designs; separate staff logins per role.
// Owner, 2 Dec 2026: Meer's agreed to a story that we write; no numbers.
// Owner, 19 Dec 2026: asked Meer's again; they said the story was not right
// and gave their own words (the quote below): fast POS, works offline, they
// manage all their drivers with it, a kitchen display (KDS) screen, whole
// system automated, easy to use. Their words are used as given, in English.

const story: CustomerStory = {
  slug: "meers-cafe",
  name: "Meer's Cafe",
  city: "Rawalpindi",
  country: "Pakistan",
  kind: "Fast food café",
  businessPath: "/pk/restaurants",
  summary:
    "A fast food café on Murree Road, Rawalpindi, that takes delivery and pickup orders on its own website, with no app commission.",
  seo: {
    title: "Meer's Cafe, Rawalpindi: Own Online Orders and POS",
    description: `How Meer's Cafe in Shamsabad, Rawalpindi runs its counter, kitchen tickets and its own delivery website on ${BRAND_NAME}, with free delivery within 2 km and no commission.`,
    keywords: [
      "meer's cafe rawalpindi",
      "restaurant pos case study pakistan",
      "fast food online ordering website pakistan",
      "restaurant own delivery website no commission",
    ],
  },
  og: {
    eyebrow: "Customer story · Rawalpindi",
    title: "Meer's Cafe runs counter, kitchen and drivers on one system.",
    sub: "Fast POS that works offline, a kitchen screen, own drivers and own website.",
    pills: ["Fast food", "Offline POS", "Kitchen display", "Own drivers"],
  },
  headline: "Meer's Cafe runs its counter, kitchen and drivers on one fast system.",
  intro:
    "Meer's Cafe is a fast food café in Shamsabad, on Murree Road in Rawalpindi, near Maryam Hall. Burgers, broast, pizza and fries, made to order for the neighbourhood. In November 2026 they moved their counter, their kitchen, their drivers and their online orders onto one system.",
  facts: [
    { label: "Business", value: "Fast food café: counter, pickup and delivery" },
    { label: "Where", value: "Shamsabad, Murree Road, Rawalpindi" },
    { label: "On Tajir Point since", value: "November 2026" },
    { label: "Delivery", value: "Free, within 2 km by road" },
    { label: "Payment online", value: "Cash on delivery" },
  ],
  uses: [
    "Counter POS, also offline",
    "Order Desk for online orders",
    "Kitchen display (KDS) and kitchen tickets",
    "Their own drivers",
    "Own order website",
    "Deals and banners",
    "Delivery areas by road distance",
    "Staff logins per role",
  ],
  links: [{ label: "Meer's Cafe order website", url: "https://meers-cafe.tajirpoint.com" }],
  quote: {
    text: "Tajir Point's POS is very fast, and it works offline too. We manage all our drivers with it, they gave us a KDS screen for the kitchen, and our whole system is automated. It is very easy to use.",
    by: "Meer's Cafe, Rawalpindi",
    note: "Told to our team in December 2026, translated from Urdu",
  },
  image: {
    src: "/media/customers/meers-cafe/order-website.webp",
    alt: "Meer's Cafe order website asking the customer to choose delivery or pick-up and their area",
    width: 1280,
    height: 800,
    caption:
      "Meer's order website first asks for delivery or pick-up and the customer's area. Screenshot taken 2 December 2026.",
  },
  blocks: [
    {
      id: "before",
      heading: "What they wanted",
      paragraphs: [
        "A small fast food place lives on repeat customers from the streets around it. Meer's wanted those customers to order straight from them: a link they could share on Instagram, Facebook and WhatsApp, with the real menu and today's deals, and no share of every order going to a delivery app.",
        "They also wanted the counter and the kitchen to see the same orders. An online order that lives on one phone while the counter bills on paper is how orders get missed on a busy night.",
      ],
    },
    {
      id: "setup",
      heading: "How it was set up",
      paragraphs: [
        "We built the menu from their printed menu card: every category in the same order as the card, sizes as choices on each dish, and an extra dip add-on. Each category has a picture, and deals sit at the top as banners.",
        "Their order website uses the fast food layout: the customer picks delivery or pickup and their area first, then sees the menu on one page, with categories that stay at the top while they scroll. Choosing a burger can suggest fries and a dip before checkout.",
        "Delivery is set the way Meer's actually delivers: free, within 2 km of the café measured by road, not as the crow flies. A customer can search their address on Google maps or use their current location, and the page tells them straight away whether Meer's delivers there.",
      ],
      bullets: [
        "Menu built from their own menu card",
        "Fast food order website at meers-cafe.tajirpoint.com",
        "Delivery and pickup, cash on delivery",
        "Free delivery within 2 km by road",
        "Deals as banners and a promotion pop-up",
      ],
    },
    {
      id: "flow",
      heading: "How an order moves through the café",
      paragraphs: [
        "An order from the website rings on the Order Desk until someone accepts it. The kitchen ticket prints with the dishes, choices and add-ons, and the order shows on the counter with the customer's name, number and address.",
        "Meer's prints on their own 80 mm designs: the customer receipt, the kitchen ticket, the online order ticket, the bill, the token and the delivery slip. Every slip carries the address of their order website, so a walk-in customer takes home the link for next time.",
        "Each person signs in with their own login for their role, so the counter, the kitchen and the owner each see what they need, and the owner can see who did what.",
      ],
    },
    {
      id: "kitchen-drivers",
      heading: "Kitchen screen, drivers and offline billing",
      paragraphs: [
        "The kitchen works from a kitchen display (KDS) screen: new orders appear on it as soon as they are placed or accepted, so the cooks do not wait for a paper ticket to be carried in.",
        "Meer's delivers with their own drivers, and they manage all of them from the same system: who is out, which order each driver has, and when it is delivered.",
        "The counter keeps billing when the internet drops, and the sales sync when it comes back. In Meer's own words, the system is fast, automated and easy to use.",
      ],
    },
    {
      id: "own-website",
      heading: "Why their own website matters",
      paragraphs: [
        "A delivery app brings new customers, but it takes a commission on every order, including the regulars who would have ordered anyway. Meer's own link has no commission per order: the customer orders from Meer's, the money is Meer's, and the customer's number stays with Meer's for the next order.",
        `Meer's changes the menu, prices, deals, delivery areas and opening hours themselves from the ${BRAND_NAME} back office. When a dish sells out or a deal ends, the website shows it straight away.`,
      ],
    },
    {
      id: "honest",
      heading: "What is not set up yet",
      paragraphs: [
        "Online payment is off for now: customers pay cash on delivery or at pickup. Card and wallet payments online need a payment gateway connected to their account, and they can add one later.",
      ],
    },
  ],
  disclosure: `Written by the ${BRAND_NAME} team with Meer's Cafe's permission, from how their account is set up today. The quote is their own words. We have not included sales figures.`,
  datePublished: "2026-12-02",
  dateModified: "2026-12-19",
};

export default story;
