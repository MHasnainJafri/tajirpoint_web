import type { Guide } from "./types";
import { BRAND_NAME } from "@/lib/config/brand";

// First "news" post (blog launch, 19 Dec 2026). Every item is from a release
// that is LIVE on the Tajir Point server (release log, 7-17 Dec 2026):
// 07-8 pre-order switch, 07-9 halal symbol, 16-2 Order Desk with online
// ordering, 16-7 booking fixes, 16-9 item label switch, 17-1 table pay-first,
// 17-2 Book a driver (Android Order Desk; iPad needs a store build), and the
// 14-day free trial (plan + site 16 Dec). OWNER TO REVIEW before release.
const post: Guide = {
  slug: "whats-new-december-2026",
  kind: "news",
  category: "Product news",
  title: `What's new in ${BRAND_NAME}: December 2026`,
  seoTitle: "What's New in December 2026: 8 Updates",
  seoDescription: `${BRAND_NAME} in December 2026: a 14-day free trial, the Order Desk with every online-ordering plan, pre-order and booking switches, item labels and more.`,
  keywords: [
    `${BRAND_NAME} updates`,
    "restaurant POS new features",
    "online ordering updates",
    "order desk app",
  ],
  summary:
    "Eight changes that went live for shops and restaurants in the first half of December, in plain words: who each one is for and where to switch it on.",
  shortAnswer: `In December 2026 ${BRAND_NAME} cut the free trial to a clear 14 days, gave every shop with online ordering the Order Desk at no extra cost, and added switches for pre-orders, table bookings, the halal symbol and kitchen item labels. Table orders that pay first now keep the card step open, and the Android Order Desk can book a delivery driver.`,
  keyPoints: [],
  sections: [
    {
      id: "everyone",
      heading: "For everyone",
      blocks: [
        { type: "h3", text: "A 14-day free trial" },
        {
          type: "p",
          text: "New shops now get **14 days free** to try everything before choosing a plan. Shops that started a trial before 16 December keep the trial end date they already had. See [pricing](/pricing).",
        },
      ],
    },
    {
      id: "restaurants",
      heading: "For restaurants and takeaways",
      blocks: [
        { type: "h3", text: "The Order Desk comes with online ordering" },
        {
          type: "p",
          text: "Every shop that takes online orders now has the **Order Desk** (on the web and in the Order Desk app) included. It is where new orders ring, get accepted and get their ready time, so it no longer has to be switched on separately.",
        },
        { type: "h3", text: "Book a driver from the Order Desk" },
        {
          type: "p",
          text: "On the **Android** Order Desk you can now book a delivery driver for an order from the order screen. The iPad app gets it with its next App Store update.",
        },
        { type: "h3", text: "Item labels: switch them off per dish" },
        {
          type: "p",
          text: "Shops that print a sticker for each item can now turn labels off for single dishes, such as sauces and drinks, so only the items that need a label get one. Find it under **Menu setup → Item labels**, or in a dish's settings.",
        },
        { type: "h3", text: "Allow pre-orders: a switch of its own" },
        {
          type: "p",
          text: "**Hours and ordering** now has an **Allow pre-orders** switch, and you choose how early a pre-order is sent to the Order Desk before its time.",
        },
      ],
    },
    {
      id: "order-website",
      heading: "For your ordering website",
      blocks: [
        { type: "h3", text: "Table bookings you can switch off" },
        {
          type: "p",
          text: "When **Book a table** is off, the booking page says bookings are not available instead of taking requests. Guests whose booking is accepted get an SMS, and an email if they gave one, and can view or cancel the booking from a link.",
        },
        { type: "h3", text: "Pay-first table orders keep the card step" },
        {
          type: "p",
          text: "When a restaurant asks table guests to pay before the kitchen starts, the card step now stays on screen until the payment is done, so an order is no longer left unpaid.",
        },
        { type: "h3", text: "The halal symbol" },
        {
          type: "p",
          text: "Restaurants can show the round halal symbol instead of the word, on every item, on chosen items, on the home page only, or not at all. Find it in **Order page settings → Ordering → Halal symbol**.",
        },
      ],
    },
    {
      id: "full-list",
      heading: "Where to see every change",
      blocks: [
        {
          type: "p",
          text: "The [What's new](/changelog) page lists features month by month. Questions about any of these? [Get a call back](/get-a-call) and someone from the team will show you.",
        },
      ],
    },
  ],
  faqs: [],
  links: [
    { label: "Pricing", href: "/pricing", note: "Plans and the 14-day free trial" },
    { label: "What's new", href: "/changelog", note: "Every released feature, month by month" },
    {
      label: "Get a call back",
      href: "/get-a-call",
      note: "A person calls within one working day",
    },
  ],
  related: ["choose-restaurant-pos", "restaurant-opening-checklist"],
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  og: {
    eyebrow: "News · December 2026",
    title: `What's new in ${BRAND_NAME} this December.`,
    sub: "14-day free trial, Order Desk with online ordering, booking and pre-order switches, item labels.",
    pills: ["Free trial", "Order Desk", "Bookings", "Labels"],
  },
};

export default post;
