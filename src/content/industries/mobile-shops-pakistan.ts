import type { IndustryPage } from "./types";
import {
  FBR_ROW,
  PK_FACT_CURRENCY,
  PK_FAQ_FBR,
  PK_FAQ_WALLETS,
  PK_PAYMENTS,
  PK_TAX_NOTE,
} from "@/content/locations/pk-common";
import { BRAND_NAME } from "@/lib/config/brand";

// Checked 2 Dec 2026 against origin/main (backend d6e51cc7, web 9acbb7c7):
//  - IMEI 1 + IMEI 2 on the goods receipt, IMEI 2 unique per shop (72c46883)
//  - PTA status per unit: PTA Approved / Non-PTA / PTA Tax Paid (serial_number.py)
//  - IMEI scan at the till (web POSScreen); device lookup by IMEI, invoice or
//    phone inside New claim / repair (service_desk/services/device_lookup.py);
//    the Sales list search does NOT take IMEI
//  - trade-in records IMEI 2 and PTA status (trade_in/models/trade_in.py)
//  - repair job cards with statuses, parts from stock, labour, advances
//  - instalments: monthly dues on the khata, optional mark-up, guarantor CNIC,
//    overdue list; reminders manual (domains/installments)
//  - JazzCash/Easypaisa add-ons not live
//  - purchasing (goods receipt) and branches are Business-plan features

const page: IndustryPage = {
  place: "pakistan",
  slug: "mobile-shops",
  business: "electronics-mobile",
  label: "Mobile shops",
  summary:
    "POS for mobile phone shops in Pakistan: IMEI 1 and 2 with PTA status per handset, used phones with CNIC, repair job cards, instalments and khata.",
  seo: {
    title: "Mobile Shop Software in Pakistan (IMEI & PTA)",
    description: `Mobile shop POS for Pakistan: IMEI 1 and IMEI 2 with PTA status on every handset, used phone buying with CNIC, repair job cards, instalment plans with a guarantor, khata and accessories.`,
    keywords: [
      "mobile shop software pakistan",
      "mobile shop pos pakistan",
      "imei tracking software pakistan",
      "mobile repair shop software",
      "mobile shop billing software",
      "mobile phone installment software pakistan",
      "pta approved stock software",
    ],
  },
  og: {
    eyebrow: "Mobile shop POS in Pakistan",
    title: "Every handset by its IMEI, with its PTA status.",
    sub: "Used phones with CNIC, repairs, instalments and khata, on one system.",
    pills: ["IMEI 1 & 2", "PTA status", "Repairs", "Instalments"],
  },
  hero: {
    eyebrow: "Mobile shop software in Pakistan",
    headline: "Every handset by its IMEI, with its PTA status.",
    sub: 'The first question a buyer asks is "PTA approved?". Record both IMEIs and the PTA status of every phone when it arrives, sell the exact handset, and find it again when it comes back for a repair.',
  },
  facts: [
    PK_FACT_CURRENCY,
    {
      label: "Handsets",
      value: "IMEI 1 and IMEI 2 on every phone, with PTA Approved, Non-PTA or PTA Tax Paid.",
    },
    {
      label: "Repairs",
      value:
        "Job cards from checking to delivered, with parts from your stock, labour and advance paid.",
    },
    {
      label: "Credit",
      value: "Instalment plans with monthly dues and a guarantor, on top of ordinary khata.",
    },
  ],
  features: {
    heading: "Built for the mobile market",
    intro:
      "New phones, used phones, accessories and repairs at one counter. These are the parts mobile shop owners ask about first.",
    items: [
      {
        id: "imei",
        title: "IMEI 1, IMEI 2 and PTA status",
        benefit:
          "Know exactly which handset you bought, whether it is PTA approved, and who you sold it to.",
        bullets: [
          "Both IMEIs entered when the stock arrives",
          "PTA Approved, Non-PTA or PTA Tax Paid per handset",
          "Scan the IMEI at the till to sell that exact phone",
          "Each handset keeps its own purchase cost",
        ],
      },
      {
        id: "used",
        title: "Used phones, bought with CNIC",
        benefit:
          "Buying a used phone from a walk-in seller? Record the seller, the IMEIs and the PTA status before the money leaves the drawer.",
        bullets: [
          "Trade-in against a new phone, or a straight purchase",
          "Seller CNIC photos kept private, never printed",
          "IMEI 2 and PTA status on the trade-in",
          "Resell it as a used unit with its own cost",
        ],
      },
      {
        id: "repairs",
        title: "Repair job cards",
        benefit:
          "Every repair gets a job card, so nothing is lost between the counter and the technician.",
        bullets: [
          "Checking, waiting for the customer's OK, repairing, ready, delivered",
          "Parts taken from your stock, plus labour",
          "Advance paid recorded on the job",
          "Find the phone by IMEI, invoice number or customer phone",
        ],
      },
      {
        id: "instalments",
        title: "Instalments and khata",
        benefit:
          "Sell a phone on monthly instalments with a guarantor, and see who is late without a register.",
        bullets: [
          "Monthly dues with optional mark-up",
          "Guarantor details and CNIC",
          "Overdue list for follow-up",
          "Ordinary khata for regular customers and suppliers",
        ],
      },
      {
        id: "variants",
        title: "Models, colours, storage and accessories",
        benefit:
          "One model with every colour and storage size, each with its own stock and price, and accessories as normal products.",
        bullets: [
          "Colour and storage as versions",
          "Barcodes on accessories",
          "Free gifts on the bill, at cost in profit",
          "Quotations for bulk and corporate buyers",
        ],
      },
      {
        id: "warranty",
        title: "Warranty and supplier returns",
        benefit:
          "Print the warranty end date on the invoice, open a claim when the phone comes back, and return faulty units to the distributor by IMEI.",
        bullets: [
          "Warranty end date and your terms on the invoice",
          "Warranty claims screen",
          "Return named units to the supplier",
          "Buyer's CNIC on the invoice, masked",
        ],
      },
    ],
  },
  tax: {
    heading: "Tax on a mobile shop",
    intro: `Phones and accessories are goods, so sales tax goes to FBR. ${BRAND_NAME} prints your NTN and STRN on invoices and records the tax on every sale.`,
    rows: [FBR_ROW],
    note: PK_TAX_NOTE,
  },
  blocks: [PK_PAYMENTS],
  sections: [
    {
      id: "pta",
      heading: "Why the PTA status belongs on every handset",
      paragraphs: [
        "In Pakistan a phone that is not PTA approved can be cheaper to buy, but it may not work on local SIMs and it is worth less when you sell it. Mixing Non-PTA stock with approved stock on the shelf is how a shop ends up selling the wrong unit at the wrong price.",
        `In ${BRAND_NAME} the PTA status is recorded on the handset itself, next to both IMEIs, so the counter sees it at the moment of sale and the price follows the unit you actually sell.`,
      ],
    },
    {
      id: "plans",
      heading: "Which plan a mobile shop needs",
      paragraphs: [
        "Entering stock with IMEIs (goods receipts) and running more than one branch are on the Business plan. We will tell you honestly which plan fits during the demo.",
      ],
    },
  ],
  notYet: {
    heading: "What we have not built yet",
    intro: "Better you hear it now than after you switch.",
    items: [
      "No PTA or DIRBS connection: the PTA status is what you record, we do not check it with PTA.",
      "The sales list does not search by IMEI yet; find a sold phone by IMEI from the repair and claim screens.",
      "Instalment reminders are not sent automatically; the overdue list tells you who to call.",
      "JazzCash and Easypaisa payment add-ons are not live; record wallet payments with their reference.",
      "No FBR connection yet: we record the tax but do not send invoices to FBR.",
    ],
  },
  faqs: [
    {
      q: "Can I record both IMEIs and the PTA status?",
      a: "Yes. IMEI 1 and IMEI 2 are entered when the stock arrives, with the PTA status (PTA Approved, Non-PTA or PTA Tax Paid) on each handset. The same IMEI 2 cannot be entered twice in one shop.",
    },
    {
      q: "Can I find a phone I sold months ago by its IMEI?",
      a: "Yes, from the repair and warranty claim screens: search by IMEI, invoice number or the customer's phone number to see the unit and its sale.",
    },
    {
      q: "Can I sell phones on instalments?",
      a: "Yes. Set monthly dues with an optional mark-up, record a guarantor with CNIC, and see overdue plans in one list. Reminders are not sent automatically.",
    },
    {
      q: "Does it handle repairs?",
      a: "Yes. Each repair gets a job card that moves from checking to delivered, with parts from your stock, labour and any advance the customer paid.",
    },
    PK_FAQ_WALLETS,
    PK_FAQ_FBR,
  ],
  cta: {
    headline: "Know where every handset went.",
    sub: "Book a free demo and we will show IMEI and PTA tracking, repairs and instalments on your own stock.",
  },
  cities: ["lahore", "karachi", "islamabad-rawalpindi", "peshawar", "faisalabad"],
  updated: "2026-12-02",
};

export default page;
