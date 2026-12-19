import type { Guide } from "./types";
import { BRAND_NAME } from "@/lib/config/brand";

// Week 4 post (TP-607), 19 Dec 2026. Written for the kiryana owner who asked an
// AI assistant "which khata/POS app for my shop" and was told Tajir Point may
// be "too much for a small shop" (AI visibility check, 19 Dec). No prices here
// (guides never carry prices; they come from the plans API on /pricing).
// Every Tajir Point claim is already on the live site:
// - /business/grocery-kiryana: barcode checkout (USB/Bluetooth scanners), hold
//   a sale, receipts in English/Urdu/Arabic, cartons/kg/pieces with unit
//   conversions and per-unit prices, retail and wholesale price lists, credit
//   ledger with limits, low-stock alerts, reorder suggestions, expiry dates on
//   batches, offline sales with credit up to each customer's limit, register
//   cash count, Z-report, expenses and petty cash, Android with Sunmi/iMin
//   built-in printers, WhatsApp statements on any plan.
// - /features/khata and /guides/digital-khata: reminders, statements.
// - Guide sidebar / CTA: "We move your data from Excel or your old POS for free".
// - Plans API: 14-day free trial with everything.
const guide: Guide = {
  slug: "kiryana-store-software",
  category: "Credit & cash",
  title: "Software for a kiryana store: what a small shop really needs",
  seoTitle: "Kiryana Store Software: What You Need",
  seoDescription:
    "What software a small kiryana or general store really needs: fast billing, a khata with limits, cartons to pieces, low-stock alerts, and what you can skip.",
  keywords: [
    "kiryana store software",
    "kiryana shop app",
    "general store POS Pakistan",
    "grocery store billing software",
    "khata and billing app",
    "small shop POS",
  ],
  summary:
    "Most kiryana stores do not need a big system. They need billing that is faster than a calculator, a khata that stops udhaar leaking, and stock they can trust. Here is the short list, and what to skip.",
  shortAnswer:
    "A small kiryana store needs four things from software: billing that is quicker than writing a parchi, a digital khata with a credit limit for each customer, stock that converts from cartons to pieces, and a till that keeps selling when the internet goes. Reports, purchasing and loyalty can wait. Pay only for what saves you money every week.",
  keyPoints: [
    "The four jobs a kiryana system must do well",
    "What you can safely skip in the first year",
    "How to tell if software is worth the monthly fee",
    "A one-week trial plan before you decide",
  ],
  sections: [
    {
      id: "what-it-must-do",
      heading: "What does a kiryana store actually need from software?",
      blocks: [
        {
          type: "p",
          text: "A kiryana store is busy, small and runs on trust. The owner usually sits at the counter, knows most customers by name, and gives udhaar every day. Software only helps if it makes that counter faster and the money clearer. Four jobs matter more than everything else.",
        },
        {
          type: "table",
          caption: "The four jobs, and how to check them in a demo",
          head: ["Job", "Why it matters", "How to check it"],
          rows: [
            [
              "Fast billing",
              "A queue at 7 pm loses sales",
              "Scan five items and print a bill. Time it against your calculator.",
            ],
            [
              "Khata with limits",
              "Udhaar is where small shops lose the most",
              "Sell on credit to a test customer, set a limit, then try to go over it.",
            ],
            [
              "Cartons, kilos and pieces",
              "You buy by the carton and sell by the piece",
              "Receive one carton of 24 and sell 3 pieces. Stock should show 21.",
            ],
            [
              "Works offline",
              "Internet and power cut out several times a day",
              "Switch the Wi-Fi off and keep billing. Switch it on and check the sales arrive.",
            ],
          ],
        },
        {
          type: "p",
          text: "If a system fails any one of these, it will end up back in the drawer, however good its reports look.",
        },
      ],
    },
    {
      id: "billing",
      heading: "Billing: faster than the calculator, or it is not worth it",
      blocks: [
        {
          type: "p",
          text: "Most of your products already carry a barcode. A cheap USB or Bluetooth scanner reads it in under a second, and the price comes up by itself, so nobody has to remember the new rate of cooking oil. For loose items like daal, sugar or rice, you sell by the kilo and type the weight.",
        },
        {
          type: "list",
          items: [
            "**Hold a sale:** a customer forgets the eggs, you put their bill on hold and serve the next person.",
            "**Receipts in Urdu:** many customers read Urdu more easily than English.",
            "**Cash, card or split:** part cash, part card, on one bill.",
            "**Any device:** an Android till with a built-in printer is enough for a small counter.",
          ],
        },
        {
          type: "p",
          text: `${BRAND_NAME} does all of these at the counter; see the [grocery and kiryana page](/business/grocery-kiryana) for the full list.`,
        },
      ],
    },
    {
      id: "khata",
      heading: "Khata: the part that pays for the software",
      blocks: [
        {
          type: "p",
          text: "Udhaar keeps regular customers coming back, but a paper register leaks money: a page goes missing, an entry is not written during a rush, or a balance is argued over and you give in. A digital khata adds every credit sale to the customer's account with the date and amount, so the balance is always the same for both of you.",
        },
        {
          type: "list",
          items: [
            "A **credit limit** for each customer, so udhaar cannot quietly grow.",
            "Payments received against the balance, with a running total.",
            "A statement you can send on WhatsApp when a customer asks what they owe.",
            "Credit sales keep working offline, up to each customer's limit.",
          ],
        },
        {
          type: "note",
          tone: "info",
          title: "A simple test",
          text: "Add up the udhaar you wrote off or forgot last year. If a khata app saves even part of that, it has paid for itself. Our [digital khata guide](/guides/digital-khata) has seven rules for giving credit safely.",
        },
      ],
    },
    {
      id: "stock",
      heading: "Stock: cartons in, pieces out",
      blocks: [
        {
          type: "p",
          text: "Kiryana stock is tricky because you buy one way and sell another. A carton of 24 soaps comes in; single soaps go out. Good software converts this for you and can keep a different price per unit, so a carton sold to a small shop and a single piece sold to a walk-in customer both come out right.",
        },
        {
          type: "list",
          items: [
            "Low-stock alerts before the shelf is empty, and reorder suggestions.",
            "Expiry dates on batches for milk, bread, medicines and packaged food.",
            "Separate retail and wholesale price lists if you also supply smaller shops.",
          ],
        },
        {
          type: "p",
          text: "You do not need to count everything on day one. Start with your top 50 products and let the system learn the rest as you sell. Our [stock counting guide](/guides/stock-counting) shows a weekly routine that takes less than an hour.",
        },
      ],
    },
    {
      id: "skip",
      heading: "What a small shop can skip in the first year",
      blocks: [
        {
          type: "p",
          text: "Software sellers love long feature lists. A one-counter kiryana store can ignore most of them at the start and still get the full benefit.",
        },
        {
          type: "list",
          items: [
            "**Loyalty points and coupons:** your loyalty is udhaar and knowing names.",
            "**Several branches and warehouses:** only when you open a second shop.",
            "**Detailed accounting:** a clean khata, a daily cash count and a monthly sales total are enough for most owners.",
            "**A website:** useful later for home delivery orders, not on day one.",
          ],
        },
        {
          type: "p",
          text: "What you should not skip is the **day-end cash count**. Count the drawer when you close, compare it with the day's cash sales, and you will notice a missing amount the same evening rather than at the end of the month.",
        },
      ],
    },
    {
      id: "worth-it",
      heading: "Is it worth a monthly fee for a small shop?",
      blocks: [
        {
          type: "p",
          text: "A fair question. Do not judge any system by its price alone; judge it by what it saves you each month. Write down three numbers before you decide:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Udhaar lost or forgotten** in a normal month.",
            "**Stock lost** to expiry, theft or wrong counting.",
            "**Customers lost** to a slow counter at rush hour.",
          ],
        },
        {
          type: "p",
          text: "If the software fixes more than it costs, it is worth it. If your shop is very small and almost all sales are cash, a free khata app may be enough for now, and that is fine. Move to a full POS when billing speed, stock or several staff start to hurt.",
        },
        {
          type: "p",
          text: "Current plans are on the [pricing page](/pricing).",
        },
      ],
    },
    {
      id: "trial-week",
      heading: "A one-week trial plan before you decide",
      blocks: [
        {
          type: "p",
          text: `${BRAND_NAME} has a 14-day free trial with everything switched on, and we move your products and customers from Excel or your old system for free. Use the first week like this:`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Day 1:** add your top 50 products with barcodes and carton sizes.",
            "**Day 2:** move your 20 biggest udhaar customers with their opening balances.",
            "**Days 3 to 5:** bill every sale on the system, including the evening rush.",
            "**Day 6:** switch the internet off for an hour and keep selling.",
            "**Day 7:** do a day-end cash count and send one customer their khata statement on WhatsApp.",
          ],
        },
        {
          type: "p",
          text: "By the end of the week you will know whether the counter is faster and the khata clearer. If not, you have lost nothing. Moving from a register or Excel? Read [how to move from Excel to a POS](/guides/excel-to-pos).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can I use my mobile phone instead of a computer?",
      a: `Yes. ${BRAND_NAME} runs on Android and in any browser. For a busy counter, an Android till with a built-in printer is easier than a phone, but a phone is fine to start.`,
    },
    {
      q: "Do I need a barcode scanner?",
      a: "Not on day one. You can search products by name. A cheap USB or Bluetooth scanner makes billing much faster once your top products are added.",
    },
    {
      q: "What happens when the internet or electricity goes?",
      a: "The till keeps billing offline, including credit sales up to each customer's limit, and the sales sync when the connection comes back. See our [load-shedding guide](/guides/load-shedding-pos) for the rest of the routine.",
    },
    {
      q: "Can I print receipts in Urdu?",
      a: "Yes. Receipts can be printed in English, Urdu or Arabic.",
    },
    {
      q: "Will my old udhaar register be lost?",
      a: "No. Each customer starts with an opening balance from your register, and every new credit sale and payment is added after it. Keep the paper register as a backup for the first month if it makes you comfortable.",
    },
  ],
  links: [
    {
      label: "Grocery and kiryana POS",
      href: "/business/grocery-kiryana",
      note: "Checkout, khata, cartons to pieces, offline",
    },
    {
      label: "Digital khata",
      href: "/features/khata",
      note: "Credit limits, statements, reminders",
    },
    { label: "Pricing", href: "/pricing", note: "Plans and the 14-day free trial" },
    { label: "Get a call back", href: "/get-a-call", note: "We set it up on your own products" },
  ],
  related: ["digital-khata", "stock-counting", "excel-to-pos"],
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  og: {
    eyebrow: "Guide · Kiryana stores",
    title: "What a kiryana store really needs from software",
    sub: "Fast billing, a khata with limits, cartons to pieces, and what to skip.",
    pills: ["Billing", "Khata", "Stock", "Offline"],
  },
};

export default guide;
