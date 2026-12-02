import type { IndustryPage } from "./types";
import {
  FBR_ROW,
  PK_FACT_CURRENCY,
  PK_FAQ_FBR,
  PK_PAYMENTS,
  PK_TAX_NOTE,
} from "@/content/locations/pk-common";
import { BRAND_NAME } from "@/lib/config/brand";

// Checked 2 Dec 2026 against origin/main (backend d6e51cc7, web 9acbb7c7).
// Laptop dealer release 2026.10.19-33 (0e9bee52) and later:
//  - versions RAM x storage (catalog/models/variant_preset.py)
//  - serial per unit with its own cost, specs, condition (inventory/models/serial_number.py)
//  - bench upgrades: new parts out of stock, old parts back at value, unit cost
//    and specs change (inventory/services/serial_upgrade.py); parts library
//  - trade-in with device photos + seller CNIC kept private (trade_in/services/photos.py)
//  - buyer CNIC masked on invoice (sales/services/buyer_identity.py)
//  - warranty end date + terms on invoice; Warranties and Claims screens (service_desk)
//  - supplier returns by named serial; split payment; dollar-rate / percent
//    reprice + WhatsApp price list; cheque register; staff commission; day book;
//    "free" charger counted in profit; minimum sale price per version;
//    dead stock report; A4 invoice with letterhead; quotations; transfers by unit
//  - purchasing (goods receipt) and branches are Business-plan features
//    (tenancy/management/commands/configure_plans.py)

const page: IndustryPage = {
  place: "pakistan",
  slug: "laptop-shops",
  business: "electronics-mobile",
  label: "Laptop shops",
  summary:
    "POS for laptop and computer dealers in Pakistan: every unit by serial with its own cost, RAM and SSD upgrades as stock, used laptops bought with CNIC, warranty and dollar-rate repricing.",
  seo: {
    title: "Laptop Shop POS Software in Pakistan",
    description: `POS for laptop and computer shops in Pakistan: serial-number stock with per-unit cost, RAM/SSD upgrades, used laptop buying with CNIC, warranty on invoices, dollar-rate repricing and WhatsApp price lists.`,
    keywords: [
      "laptop shop software pakistan",
      "computer shop pos pakistan",
      "laptop dealer software",
      "serial number inventory software pakistan",
      "used laptop shop software",
      "laptop shop billing software",
    ],
  },
  og: {
    eyebrow: "Laptop shop POS in Pakistan",
    title: "Every laptop by its serial, with its own cost and profit.",
    sub: "Upgrades, used laptops with CNIC, warranty and dollar-rate repricing.",
    pills: ["Serials", "Upgrades", "Used laptops", "Warranty"],
  },
  hero: {
    eyebrow: "Laptop shop POS in Pakistan",
    headline: "Every laptop by its serial, with its own cost and its own profit.",
    sub: "Laptop dealers don't sell boxes, they sell units: this one with 16 GB and a 512 GB SSD, that one used with a new battery. Track each unit from the day you buy it to the day the warranty ends.",
  },
  facts: [
    PK_FACT_CURRENCY,
    {
      label: "Stock",
      value:
        "Every unit by serial number, with its own purchase cost, specs and condition, new or used.",
    },
    {
      label: "Prices",
      value:
        "Reprice a whole range by dollar rate or by percent, then send the price list on WhatsApp.",
    },
    {
      label: "Paperwork",
      value:
        "A4 invoice on your letterhead with warranty end date, your terms and the buyer's CNIC, masked.",
    },
  ],
  features: {
    heading: "Built for the way laptop dealers trade",
    intro:
      "From a counter in a computer market to a dealer with three branches, these are the things laptop shops asked us for.",
    items: [
      {
        id: "serials",
        title: "Each unit by serial, with its own cost",
        benefit:
          "Two laptops of the same model rarely cost you the same. Each serial keeps its own purchase cost, so profit is right per unit, not per model.",
        bullets: [
          "Serial captured when the stock arrives",
          "Per-unit cost, specs and condition",
          "Versions by RAM and storage, each with its own stock",
          "Sell the exact unit by scanning its serial",
        ],
      },
      {
        id: "upgrades",
        title: "RAM and SSD upgrades as real stock",
        benefit:
          "When you put 16 GB in an 8 GB laptop, the new stick leaves your stock and the old one comes back at its value. The laptop's cost and specs change with it.",
        bullets: [
          "Bench upgrades on a unit in stock",
          "Upgrade during a sale for the customer",
          "Parts and upgrades library with prices",
          "Old parts return to stock at their value",
        ],
      },
      {
        id: "used",
        title: "Buying used laptops, with CNIC",
        benefit:
          "Record who sold you a used laptop, with photos of the device and the seller's CNIC, kept private and never printed.",
        bullets: [
          "Trade-in against a new sale, or a straight purchase",
          "Device photos and seller CNIC photos",
          "Condition and specs on the unit",
          "Resell it with its full history",
        ],
      },
      {
        id: "warranty",
        title: "Warranty and claims",
        benefit:
          "The invoice prints when the warranty ends and your own terms. When the customer comes back, find the unit and open a claim.",
        bullets: [
          "Warranty end date and your terms on the invoice",
          "Warranties and claims screens",
          "Return faulty units to the supplier by serial",
          "Repairs with parts from stock and labour",
        ],
      },
      {
        id: "pricing",
        title: "Prices that follow the dollar",
        benefit:
          "When the dollar moves, reprice the range in one go and send the new list to your dealers and regular buyers.",
        bullets: [
          "Reprice by dollar rate or by percent",
          "Price list shared on WhatsApp or printed",
          "Minimum sale price per version: staff need the owner to go lower",
          "Warning before anyone sells below cost",
        ],
      },
      {
        id: "profit",
        title: "Profit that counts the free charger",
        benefit:
          'A "free" bag or charger still cost you money. It shows on the bill as free and comes out of that sale\'s profit.',
        bullets: [
          "Free gifts on the bill, at cost in profit",
          "Staff commission per sale",
          "Day book (roznamcha) for the day's money",
          "Dead stock report by age",
        ],
      },
    ],
  },
  tax: {
    heading: "Tax on a laptop shop",
    intro: `Laptops and computers are goods, so sales tax goes to FBR. ${BRAND_NAME} prints your NTN and STRN on invoices and records the tax on every sale.`,
    rows: [FBR_ROW],
    note: PK_TAX_NOTE,
  },
  blocks: [
    {
      ...PK_PAYMENTS,
      heading: "Getting paid on a big ticket",
      intro:
        "A laptop sale is often paid in parts: some cash, some bank transfer, a cheque for the rest. All of that works today on one bill. The wallet add-ons below show their live status.",
      now: [
        "Split one bill across cash, transfer, card and cheque",
        "Post-dated cheques with due dates, cleared or bounced",
        "Cheques due in the next 3 days on the owner's home screen",
        "Khata: put the balance on the customer's account",
      ],
    },
  ],
  sections: [
    {
      id: "markets",
      heading: "From one counter to several branches",
      paragraphs: [
        "Many laptop shops start with one counter in a computer market and add a second shop nearby. Each branch keeps its own stock, and a transfer names the exact units that moved, so each laptop keeps its own cost and upgrade history wherever it is.",
        "Corporate and bulk buyers ask for a quotation first. Send a printable quotation and turn it into a sale when they agree.",
      ],
      bullets: [
        "Transfers by named unit between branches",
        "Quotations that turn into sales",
        "Owner sees every branch from one login",
      ],
    },
    {
      id: "plans",
      heading: "Which plan a laptop shop needs",
      paragraphs: [
        "Buying stock with serial numbers (goods receipts) and running more than one branch are on the Business plan. A shop that only sells, with stock entered another way, can start smaller. We will tell you honestly which plan fits during the demo.",
      ],
    },
  ],
  notYet: {
    heading: "What we have not built yet",
    intro: "Better you hear it now than after you switch.",
    items: [
      "No single timeline screen for one laptop: its cost, upgrades and sale are recorded, but on separate screens.",
      "Cheque reminders show on the owner's home screen; they are not sent to the customer automatically.",
      "No FBR connection yet: we record the tax but do not send invoices to FBR.",
      "JazzCash and Easypaisa payment add-ons are not live.",
    ],
  },
  faqs: [
    {
      q: "Can I track every laptop by its serial number?",
      a: "Yes. Each unit is recorded with its serial when the stock arrives, with its own cost, specs and condition, and you sell the exact unit by scanning or picking its serial.",
    },
    {
      q: "What happens to my stock when I upgrade RAM or the SSD?",
      a: "The new part leaves your stock, the old part comes back at its value, and the laptop's cost and specs change. Profit on that laptop stays correct.",
    },
    {
      q: "Can I buy used laptops from customers?",
      a: "Yes, as a trade-in against a sale or as a straight purchase. You can keep photos of the device and the seller's CNIC; the CNIC is private and never printed.",
    },
    {
      q: "Does the invoice show the warranty?",
      a: "Yes. The invoice prints the warranty end date and your own warranty terms, and the A4 invoice carries your letterhead, NTN and STRN.",
    },
    {
      q: "Can I change prices when the dollar rate changes?",
      a: "Yes. Reprice a range by dollar rate or by percent in one go, then share the new price list on WhatsApp or print it.",
    },
    PK_FAQ_FBR,
  ],
  cta: {
    headline: "Know the cost and profit of every laptop.",
    sub: "Book a free demo and we will show serials, upgrades and used laptop buying on your own models.",
  },
  cities: ["lahore", "karachi", "islamabad-rawalpindi", "peshawar", "faisalabad"],
  updated: "2026-12-02",
};

export default page;
