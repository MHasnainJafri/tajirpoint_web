import type { IndustryPage } from "./types";
import {
  KPRA_ROW,
  PK_FACT_CURRENCY,
  PK_FAQ_WALLETS,
  PK_PAYMENTS,
  PK_TAX_NOTE,
  PRA_ROW,
  PROVINCE_CHECKED,
  SRB_ROW,
  SRC_KPRA_RIMS,
  SRC_PRA_FISCAL_DEVICE,
  SRC_PRA_HOME,
  SRC_SRB_HOME,
} from "@/content/locations/pk-common";
import { BRAND_NAME } from "@/lib/config/brand";

// Checked 2 Dec 2026 against origin/main (backend d6e51cc7, web 9acbb7c7,
// order page deab8e1):
//  - desktop app takes orders offline on every till; kitchen screens keep
//    working over the shop Wi-Fi through the desktop till (web 1898cb36)
//  - Urdu receipts/tickets printed by the till (tenancy/print_language.py);
//    tickets the server sends straight to a network printer print in English
//  - deals, combos, "make it a meal", pizza buy 1 get 1 (release 2026.11.25-1)
//  - order page: delivery by radius / distance bands / drawn area, cash on
//    delivery default, table booking (1 Dec), dine-in QR with split bill
//  - Foodpanda for restaurants NOT built (order_channels/registry.py)
//  - no PRA/SRB/KPRA link; fbr-integration "coming soon"
//  - order page needs the Shop plan or above (configure_plans.py)

const page: IndustryPage = {
  place: "pakistan",
  slug: "restaurants",
  business: "restaurants",
  label: "Restaurants",
  summary:
    "Restaurant POS for Pakistan: deals and meal upgrades, your own delivery website with no commission, Urdu kitchen tickets, riders, and honest PRA/SRB status.",
  seo: {
    title: "Restaurant POS in Pakistan",
    description: `Restaurant POS software for Pakistan: deals and combos, your own online order website with cash on delivery and no commission, Urdu kitchen tickets, riders, offline tills and honest PRA/SRB notes.`,
    keywords: [
      "restaurant pos pakistan",
      "best restaurant pos in pakistan",
      "restaurant software pakistan",
      "restaurant billing software pakistan",
      "fast food pos pakistan",
      "online ordering website for restaurants pakistan",
      "kitchen display system pakistan",
    ],
  },
  og: {
    eyebrow: "Restaurant POS in Pakistan",
    title: "Your counter, your kitchen and your own delivery website.",
    sub: "Deals, Urdu kitchen tickets, riders and cash on delivery. No commission on your own orders.",
    pills: ["Deals", "Own website", "Riders", "Urdu tickets"],
  },
  hero: {
    eyebrow: "Restaurant POS in Pakistan",
    headline: "Your counter, your kitchen and your own delivery website, on one system.",
    sub: "Built for how Pakistani restaurants sell: deals and meal upgrades, delivery orders that come in on WhatsApp and Instagram, cash on delivery, riders who settle cash at the end of the shift, and power cuts in the middle of dinner.",
  },
  facts: [
    PK_FACT_CURRENCY,
    {
      label: "Kitchen tickets",
      value:
        "Receipts and kitchen tickets print in Urdu or English from the till, one ticket per station: grill, tandoor, drinks.",
    },
    {
      label: "Online orders",
      value:
        "Your own order website with cash on delivery, free or paid delivery by distance, and no commission per order.",
    },
    {
      label: "Power cuts",
      value:
        "The desktop till keeps taking orders with no internet, and kitchen screens keep working over the shop Wi-Fi.",
    },
  ],
  walkthrough: {
    heading: "One order, from the counter to the kitchen",
    intro: `These are real ${BRAND_NAME} screens from our demo café. Follow one takeaway order and one online order.`,
    steps: [
      {
        title: "1. Take the order at the counter",
        text: "Tap the items, add the sauce, and pick dine-in, takeaway or delivery. Charge now, or send it to the kitchen and take payment later.",
        image: {
          src: "/images/walkthrough/restaurants-pakistan/tajir-point-restaurant-pos-takeaway-order.jpg",
          alt: "Tajir Point restaurant POS: burger and broast menu with prices in rupees, and a takeaway order of a Zingister Burger with Cold Garlic sauce and a Full Broast, total Rs2,830",
          width: 1456,
          height: 825,
          frame: "wide",
        },
      },
      {
        title: "2. The kitchen sees it at once",
        text: "Each order shows on the kitchen screen with its add-ons in colour and a timer. The cook taps Mark ready when it is done.",
        image: {
          src: "/images/walkthrough/restaurants-pakistan/tajir-point-kitchen-display-tickets.png",
          alt: "Tajir Point kitchen display: three tickets for a table and two takeaway tokens, each with items, sauces, a timer and a Mark ready button",
          width: 1547,
          height: 405,
          frame: "wide",
        },
      },
      {
        title: "3. Customers order on your own website",
        text: "Share your link on WhatsApp, Instagram and Facebook. Customers see your menu, photos and deals, and can pay cash on delivery. No commission per order.",
        image: {
          src: "/images/walkthrough/restaurants-pakistan/tajir-point-own-order-website-phone.jpg",
          alt: "A café's own Tajir Point order website on a phone: deal banner, menu categories, search and popular items with prices in rupees",
          width: 645,
          height: 950,
          frame: "phone",
        },
      },
      {
        title: "4. The Order Desk rings until someone accepts",
        text: "The online order shows how it is paid and who delivers it, with a countdown to answer. Accept, and it goes to the kitchen like a counter order.",
        image: {
          src: "/images/walkthrough/restaurants-pakistan/tajir-point-order-desk-new-online-order.png",
          alt: "Tajir Point Order Desk: a new online delivery order for Rs900, own rider, cash, with Accept and Reject buttons and an answer countdown",
          width: 720,
          height: 430,
          frame: "wide",
        },
      },
    ],
  },
  features: {
    heading: "What a restaurant in Pakistan needs from its POS",
    intro: `The same ${BRAND_NAME} runs dine-in, takeaway and delivery. These are the parts Pakistani restaurant owners ask about first.`,
    items: [
      {
        id: "deals",
        title: "Deals the way customers order them",
        benefit:
          "Deals are how most people order here: a deal for two, a family deal, a burger that becomes a meal.",
        bullets: [
          "Deals and combos with their own price",
          '"Make it a meal?" upgrade with a side and a drink',
          "Pizza buy 1 get 1, priced per pizza",
          "Time-limited deals and banners you switch on and off",
        ],
      },
      {
        id: "own-website",
        title: "Your own order website, no commission",
        benefit:
          "Share one link on WhatsApp, Instagram and Facebook. Customers order from you, and the money and the customer's number stay with you.",
        bullets: [
          "Menu with photos, sizes, add-ons and deals",
          "Delivery and pickup, cash on delivery by default",
          "Delivery area by distance from your restaurant, by road if you want",
          "Free delivery, or a fee by distance band",
          "Table booking from the same website",
        ],
      },
      {
        id: "order-desk",
        title: "Online orders that never get missed",
        benefit:
          "Every online order rings on the Order Desk until someone accepts it, then goes to the kitchen and the counter together.",
        bullets: [
          "Loud ring until the order is accepted",
          "Accept or decline, with the customer's number and address",
          "Packer screen to check the bag before it goes out",
        ],
      },
      {
        id: "kitchen",
        title: "Kitchen tickets and kitchen screens",
        benefit:
          "Each station gets its own ticket or screen, so the tandoor never waits for a paper slip from the counter.",
        bullets: [
          "One ticket or screen per station",
          "Tickets in Urdu or English, printed by the till",
          "Token numbers for the takeaway counter",
          "Your own receipt and ticket designs",
        ],
      },
      {
        id: "dine-in",
        title: "Dine-in, tables and waiters",
        benefit: "From a family hall to a ten-table café: see every table and every open bill.",
        bullets: [
          "Floor plan, open, move and merge tables",
          "Waiter app on Android phones",
          "Order at the table by QR code, split the bill",
          "Courses: send starters now, mains later",
        ],
      },
      {
        id: "riders",
        title: "Your own riders and their cash",
        benefit:
          "Hand each delivery to a rider and settle the cash they collected at the end of the shift, rider by rider.",
        bullets: [
          "Rider app for Android with directions",
          "Delivery confirmed by the rider",
          "Cash collected and rider pay tracked per shift",
        ],
      },
    ],
  },
  story: {
    slug: "meers-cafe",
    line: "A fast food café on Murree Road that takes delivery and pickup orders on its own website, with free delivery within 2 km.",
  },
  tax: {
    heading: "PRA, SRB and KPRA: where we stand",
    intro: `Restaurants pay sales tax on services to their province: PRA in Punjab, SRB in Sindh, KPRA in Khyber Pakhtunkhwa, and FBR in Islamabad. ${BRAND_NAME} puts the right tax rate on every bill and gives you tax reports, but it does not send invoices to any of these authorities yet.`,
    rows: [PRA_ROW, SRB_ROW, KPRA_ROW],
    note: `If your authority has told you to connect your POS to its system, talk to us before you switch, so you are not left without a connection. Our PRA and SRB guide explains what each one asks for. ${PK_TAX_NOTE}`,
  },
  blocks: [
    {
      ...PK_PAYMENTS,
      heading: "Getting paid: cash, cards and wallets",
      intro:
        "Most restaurant payments in Pakistan are cash, card machine or a wallet transfer, and all of these work today. The add-ons below will let customers pay online and mark the order paid by themselves; their status comes straight from our system.",
    },
  ],
  sections: [
    {
      id: "foodpanda",
      heading: "Foodpanda and your own orders",
      paragraphs: [
        `Many restaurants stay on Foodpanda for new customers. ${BRAND_NAME} does not connect to Foodpanda yet, so Foodpanda orders are still taken on the Foodpanda tablet and rung up at the counter.`,
        "Your regulars are different. They already know you, so send them to your own order website: the same menu and deals, and no commission on the order. Print the website address on every receipt and delivery slip so walk-in customers take it home.",
      ],
    },
    {
      id: "load-shedding",
      heading: "When the power or the internet goes",
      paragraphs: [
        `The ${BRAND_NAME} desktop app for Windows and Mac keeps every till taking orders with no internet. Kitchen screens keep working over your shop Wi-Fi through the desktop till, and everything syncs when the line is back.`,
        "Online orders need the internet to reach you, so keep a mobile data connection or a backup line on the Order Desk tablet.",
      ],
      bullets: [
        "Desktop till takes orders offline",
        "Kitchen screens work over shop Wi-Fi",
        "Sales sync when the internet is back",
      ],
    },
    {
      id: "urdu",
      heading: "Urdu for the kitchen, English for the bill",
      paragraphs: [
        "Your kitchen staff can read tickets in Urdu while the customer's bill prints in English, or the other way round. Every screen in the POS can be switched to Urdu too.",
        "Urdu is printed by the till itself. Tickets sent straight from the server to a network printer come out in English, so if Urdu tickets matter in your kitchen, print them from the till.",
      ],
    },
  ],
  notYet: {
    heading: "What we have not built yet",
    intro: "Better you hear it now than after you switch.",
    items: [
      "No PRA, SRB or KPRA connection: we record the tax, but we do not send invoices to the authority.",
      "No Foodpanda connection for restaurants: Foodpanda orders stay on the Foodpanda tablet.",
      "JazzCash and Easypaisa payments inside the order website are not live; customers pay cash on delivery, or pay you by transfer and you note the reference.",
      "Customer ordering app in your own brand: coming soon.",
    ],
  },
  faqs: [
    {
      q: "What is the best restaurant POS in Pakistan?",
      a: `It depends on what you need most. If your province requires a PRA or SRB connection today, pick a POS that has one, because ${BRAND_NAME} does not yet. If you want deals, your own delivery website without commission, Urdu kitchen tickets, riders and offline tills in one system, ${BRAND_NAME} fits well. Our guide to the best POS software in Pakistan compares the main options honestly.`,
    },
    {
      q: "Can I take online orders without paying commission?",
      a: "Yes. Your order website is your own link. There is no commission per order; it is part of the Shop plan and above.",
    },
    {
      q: "Does it work during load-shedding?",
      a: `Yes, on the ${BRAND_NAME} desktop app for Windows and Mac: every till keeps taking orders with no internet, and kitchen screens keep working over the shop Wi-Fi. Online orders need an internet connection to arrive.`,
    },
    {
      q: "Is it connected to PRA or SRB?",
      a: `No, not yet. ${BRAND_NAME} puts the right tax on every bill and gives you tax reports, but it does not send invoices to PRA, SRB or KPRA. If you must be connected today, talk to us before you switch.`,
    },
    {
      q: "Can kitchen tickets print in Urdu?",
      a: "Yes. The till prints receipts and kitchen tickets in Urdu or English. Tickets sent straight from the server to a network printer print in English.",
    },
    {
      q: "Do I need special hardware?",
      a: "No. A Windows PC, a Mac or an Android till for the counter, any tablet or PC with a browser for the kitchen screen, and an 80 mm thermal printer. Use the printers you already have if they are thermal.",
    },
    PK_FAQ_WALLETS,
  ],
  sources: [SRC_PRA_HOME, SRC_PRA_FISCAL_DEVICE, SRC_SRB_HOME, SRC_KPRA_RIMS],
  checked: { ...PROVINCE_CHECKED },
  cta: {
    headline: `Run your restaurant on ${BRAND_NAME}.`,
    sub: "Book a free demo with your own menu. We set up your deals, your kitchen tickets and your order website with you.",
  },
  cities: ["lahore", "karachi", "islamabad-rawalpindi", "faisalabad", "peshawar"],
  updated: "2026-12-12",
};

export default page;
