/**
 * POS and shop terms in plain words (/guides/glossary, TP-610, 19 Dec 2026).
 * One or two sentences each; general definitions, not legal or tax advice.
 * `guide` = the blog post that covers the term in depth.
 */
export interface GlossaryTerm {
  id: string;
  term: string;
  /** Other names people search for. */
  alsoCalled?: string[];
  definition: string;
  guide?: string;
}

export const GLOSSARY_PAGE = {
  path: "/guides/glossary",
  title: "POS and shop glossary: khata, KOT, FBR, PRA and more",
  seoTitle: "POS Glossary: Khata, KOT, FBR, PRA, COD",
  seoDescription:
    "Plain meanings of the words shop and restaurant owners in Pakistan meet when choosing a POS: khata, udhaar, KOT, KDS, FBR POS integration, PRA, SRB, COD.",
  intro:
    "Short, plain meanings of the words you meet when you run a shop or restaurant and choose a point-of-sale system. Each one links to a longer guide where we have one.",
  updated: "2026-12-19",
} as const;

export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    id: "cash-on-delivery",
    term: "COD (cash on delivery)",
    definition:
      "The customer pays the rider in cash when the order arrives. Common for food and parcel deliveries in Pakistan; the shop then has to collect the cash from each rider at the end of the shift.",
  },
  {
    id: "cloud-kitchen",
    term: "Cloud kitchen",
    alsoCalled: ["ghost kitchen", "dark kitchen"],
    definition:
      "A kitchen that cooks only for delivery and takeaway, with no dining room. One cloud kitchen often runs several food brands from the same kitchen.",
  },
  {
    id: "deal",
    term: "Deal",
    alsoCalled: ["combo", "meal deal"],
    definition:
      "Several items sold together at one price, such as a burger, fries and a drink. A good POS lets the customer pick within the deal (which drink, which flavour) and still prints each item for the kitchen.",
    guide: "choose-restaurant-pos",
  },
  {
    id: "digital-khata",
    term: "Digital khata",
    definition:
      "A khata kept in an app instead of a paper register. Every credit sale and payment is saved with its date, so each customer's balance is always correct and reminders can be sent.",
    guide: "digital-khata",
  },
  {
    id: "fbr-pos-integration",
    term: "FBR POS integration",
    definition:
      "Connecting a shop's POS to the Federal Board of Revenue so each sale is reported as it happens and the receipt carries an FBR invoice number and QR code. FBR decides which businesses must integrate.",
    guide: "fbr-pos-integration",
  },
  {
    id: "food-cost",
    term: "Food cost percentage",
    definition:
      "What the ingredients of a dish cost, as a share of its selling price. If a dish sells for 1,000 and its ingredients cost 300, its food cost is 30%.",
    guide: "restaurant-food-cost",
  },
  {
    id: "kds",
    term: "KDS (kitchen display system)",
    alsoCalled: ["kitchen screen"],
    definition:
      "A screen in the kitchen that shows new orders instead of printed tickets. Cooks tap an order when it is ready, and the counter or waiter sees it at once.",
    guide: "choose-restaurant-pos",
  },
  {
    id: "khata",
    term: "Khata",
    alsoCalled: ["bahi khata", "udhaar register"],
    definition:
      "The book where a shop writes down goods given on credit and the payments that come in later. Many shops keep one khata for customers and another for suppliers.",
    guide: "digital-khata",
  },
  {
    id: "kot",
    term: "KOT (kitchen order ticket)",
    definition:
      "The slip printed in the kitchen when an order is placed, listing the items and any changes (no onions, extra spicy). A POS can print it automatically, in English or Urdu.",
    guide: "choose-restaurant-pos",
  },
  {
    id: "kpra",
    term: "KPRA",
    definition:
      "The Khyber Pakhtunkhwa Revenue Authority, which collects sales tax on services, including restaurants, in Khyber Pakhtunkhwa.",
    guide: "pra-srb-pos-integration",
  },
  {
    id: "load-shedding",
    term: "Load-shedding",
    definition:
      "Planned power cuts. For a shop it can also mean the internet goes down, which is why an offline POS that keeps selling and syncs later matters in Pakistan.",
    guide: "load-shedding-pos",
  },
  {
    id: "modifier",
    term: "Modifier",
    alsoCalled: ["add-on", "option"],
    definition:
      "A choice or change added to an item, such as size, extra cheese or no ice. Modifiers can change the price and must reach the kitchen with the item.",
  },
  {
    id: "ntn",
    term: "NTN (National Tax Number)",
    definition:
      "The tax registration number FBR gives a person or business. You usually need it before you can register for sales tax or apply for FBR POS integration.",
    guide: "fbr-pos-integration",
  },
  {
    id: "offline-pos",
    term: "Offline POS",
    definition:
      "A POS that keeps taking sales when the internet drops and sends them to the cloud when the connection returns, so the counter never stops.",
    guide: "load-shedding-pos",
  },
  {
    id: "pos",
    term: "POS (point of sale)",
    definition:
      "The system at the counter where you ring up a sale and take payment. Most POS software also keeps stock, customers, staff and reports.",
    guide: "best-pos-software-pakistan",
  },
  {
    id: "pra",
    term: "PRA",
    definition:
      "The Punjab Revenue Authority, which collects sales tax on services, including restaurants and cafés, in Punjab and asks many of them to connect their billing system.",
    guide: "pra-srb-pos-integration",
  },
  {
    id: "pre-order",
    term: "Pre-order",
    alsoCalled: ["order for later", "scheduled order"],
    definition:
      "An order placed now for a later time, such as lunch for 1 pm. The kitchen should only see it when it is time to start cooking.",
  },
  {
    id: "srb",
    term: "SRB",
    definition:
      "The Sindh Revenue Board, which collects sales tax on services, including restaurants, in Sindh.",
    guide: "pra-srb-pos-integration",
  },
  {
    id: "stock-count",
    term: "Stock count",
    alsoCalled: ["stocktake", "inventory count"],
    definition:
      "Counting what is really on the shelves and comparing it with what the system says, to find losses, theft and mistakes.",
    guide: "stock-counting",
  },
  {
    id: "strn",
    term: "STRN (Sales Tax Registration Number)",
    definition:
      "The number a business gets when it registers for sales tax. It appears on tax invoices.",
    guide: "fbr-pos-integration",
  },
  {
    id: "udhaar",
    term: "Udhaar",
    definition:
      "Goods given now and paid for later: credit to a regular customer. It is recorded in the khata.",
    guide: "digital-khata",
  },
];
