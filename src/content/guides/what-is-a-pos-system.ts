import type { Guide } from "./types";
import { BRAND_NAME } from "@/lib/config/brand";

// Keyword guide (TP-618), 20 Dec 2026. Semrush, Pakistan: "what is pos system"
// 590 searches a month, "pos system" 1.3K, "cloud based pos system" 210.
// General explainer, useful to anyone choosing a POS. No laws, deadlines or
// prices, so no official sources are needed.
// TajirPoint claims, all already on the live site (checked 20 Dec 2026):
//  - /features/offline: sales saved on the device first and synced later,
//    on the web, the desktop app and Android
//  - /downloads: desktop app for Windows and Mac, Android apps, free to install
//  - /features/inventory, /features/khata, /features/billing: stock as you
//    sell, customer credit with limits, Urdu and English receipts
//  - /business/restaurants: kitchen display, waiter app, own online order page
//  - plans API: 14-day free trial, no card
//  - FBR link: coming soon (never "live")
const guide: Guide = {
  slug: "what-is-a-pos-system",
  category: "Choosing a POS",
  title: "What is a POS system? A plain guide for shops and restaurants",
  seoTitle: "What Is a POS System? A Plain Guide for Shops",
  seoDescription:
    "What a POS system is, what it does at the counter and behind it, cloud versus desktop POS, the hardware you need and how to tell if your shop is ready for one.",
  keywords: [
    "what is pos system",
    "what is a pos system",
    "pos system",
    "pos software",
    "point of sale system",
    "cloud based pos system",
    "pos system meaning",
  ],
  summary:
    "A POS system is the till where you ring up a sale, plus the software that keeps your stock, customers and reports in step. Here is what it does, the types, the hardware and when a shop needs one.",
  shortAnswer:
    "A POS (point of sale) system is the software and hardware you use to ring up a sale and take payment. Modern POS software also updates stock as you sell, keeps customer credit, prints or sends receipts and gives you daily reports. It can run in the cloud, as a desktop app or on an Android phone or tablet, and a good one keeps billing when the internet drops.",
  keyPoints: [
    "What a POS system does at the counter and behind it",
    "Cloud POS, desktop POS and Android POS: the difference",
    "The hardware you need, and what you can skip",
    "Signs your shop or restaurant is ready for a POS",
  ],
  sections: [
    {
      id: "meaning",
      heading: "What does POS mean?",
      blocks: [
        {
          type: "p",
          text: "POS stands for **point of sale**: the moment and the place where a customer pays you. A **POS system** is everything you use at that moment: the screen where you add items, the software that works out the total and tax, and the printer or drawer beside it.",
        },
        {
          type: "p",
          text: "The old version was a cash register that only added up and opened a drawer. **POS software** does much more, because every sale is recorded with the item, the price, the cashier and the time. That record is what makes stock, credit and reports possible.",
        },
      ],
    },
    {
      id: "what-it-does",
      heading: "What does a POS system do?",
      blocks: [
        {
          type: "table",
          caption: "What a POS system does, and what it replaces",
          head: ["Job", "What the POS does", "What it replaces"],
          rows: [
            [
              "Billing",
              "Adds items by barcode, search or button, works out tax and discounts, prints or sends the receipt",
              "Hand-written bills, a calculator",
            ],
            [
              "Stock",
              "Takes each item off stock as you sell, warns before you run out",
              "Counting shelves, a stock register",
            ],
            ["Credit", "Records who owes what, with a limit per customer", "The paper khata"],
            [
              "Payments",
              "Splits cash, card and wallet payments, shows what each till should hold",
              "Counting the drawer and guessing",
            ],
            [
              "Reports",
              "Shows sales, best sellers and profit by day, shift or branch",
              "Adding up bills at night, Excel",
            ],
            [
              "Staff",
              "Gives each cashier their own login and records voids and discounts",
              "Trust",
            ],
          ],
        },
        {
          type: "p",
          text: "A **restaurant POS** adds food jobs on top: tables, modifiers like size and spice, tickets or a screen for the kitchen, delivery riders and an online order page. A **distribution POS** adds van routes, orders taken in the field and cash collected on the road.",
        },
      ],
    },
    {
      id: "types",
      heading: "Cloud POS, desktop POS and Android POS: what is the difference?",
      blocks: [
        {
          type: "p",
          text: "The difference is **where the software runs** and **where your data is kept**.",
        },
        {
          type: "list",
          items: [
            "**Cloud-based POS** runs in a browser or app and keeps your data online. You can see sales from home, add branches easily and lose nothing if a computer breaks. The risk is an internet cut, unless the POS also works offline.",
            "**Desktop POS** is installed on a Windows or Mac computer at the counter. It is fast and works with printers and cash drawers. Old desktop POS kept everything on that one computer, so a dead hard disk meant lost data.",
            "**Android POS** runs on a phone or tablet. It is cheap to start and good for small counters, waiters and riders.",
          ],
        },
        {
          type: "p",
          text: "Today the best choice is usually a mix: a **cloud POS with offline billing**, so you get the safety and reports of the cloud and the counter still works through load-shedding. Test it before you buy: switch the Wi-Fi off, make three sales, switch it on and check that exactly three sales arrive.",
        },
        {
          type: "p",
          text: `${BRAND_NAME} works this way: one account on the web, a desktop app for Windows and Mac, and Android apps, with sales saved on the device first and synced when the internet is back. [See the downloads](/downloads) and [how offline selling works](/features/offline).`,
        },
      ],
    },
    {
      id: "hardware",
      heading: "What hardware does a POS system need?",
      blocks: [
        {
          type: "p",
          text: "Less than most people think. Start with what you have and add the rest when you need it.",
        },
        {
          type: "table",
          caption: "POS hardware: what you need and what can wait",
          head: ["Hardware", "Needed?", "Notes"],
          rows: [
            [
              "A screen to bill on",
              "Yes",
              "A Windows or Mac computer, a laptop, or an Android tablet or phone",
            ],
            [
              "Receipt printer",
              "Usually",
              "A thermal printer, USB, network or Bluetooth. Some customers are happy with a receipt on WhatsApp",
            ],
            ["Barcode scanner", "For shops with many items", "Not needed for most restaurants"],
            ["Cash drawer", "If you take cash", "Opens from the receipt printer"],
            [
              "Kitchen screen or printer",
              "Restaurants",
              "Any tablet or PC with a browser can be the kitchen screen",
            ],
            [
              "UPS",
              "Strongly advised",
              "Keeps the till, printer and router on through a power cut",
            ],
          ],
        },
        {
          type: "note",
          tone: "info",
          title: "Avoid locked hardware",
          text: "Some POS companies only work with the machines they sell you. Ask before you buy whether the software runs on ordinary computers, tablets and printers, so you are not stuck if a machine breaks.",
        },
      ],
    },
    {
      id: "ready",
      heading: "Does my shop need a POS system?",
      blocks: [
        {
          type: "p",
          text: "You are ready for a POS when one or more of these is true:",
        },
        {
          type: "list",
          items: [
            "You do not know your real profit at the end of the month.",
            "Stock runs out without warning, or goes missing and nobody knows where.",
            "The khata is getting long and customers argue about what they owe.",
            "You have staff at the counter and cannot check every bill.",
            "You want a second branch, delivery or online orders.",
            "You must give proper tax invoices, or soon will.",
          ],
        },
        {
          type: "p",
          text: "If you sell a few items to the same customers and do all the billing yourself, a notebook may still be enough. Once the shop grows past what you can hold in your head, a POS pays for itself in stock you no longer lose.",
        },
      ],
    },
    {
      id: "choosing",
      heading: "How to choose POS software",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Fit:** does it handle how you sell? Cartons and pieces, weight, sizes and colours, batches and expiry, deals and tables.",
            "**Offline:** does billing keep going when the internet drops?",
            "**Language:** can your staff use it, and can receipts be in Urdu?",
            "**Your data:** can you export it, and will they move your old data in for you?",
            "**Support:** who answers on WhatsApp or the phone when something goes wrong on a busy day?",
            "**Tax:** what does it do today for FBR, PRA or SRB, and what is only promised?",
            "**Trial:** can you try it with your own items before paying?",
          ],
        },
        {
          type: "p",
          text: "Our [comparison of POS software in Pakistan](/guides/best-pos-software-pakistan) checks these points for nine systems, using each company's own pages.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is the difference between a POS and a cash register?",
      a: "A cash register adds up the sale and opens a drawer. A POS system records every item, so it also keeps stock, customer credit, staff and reports up to date.",
    },
    {
      q: "What is POS software?",
      a: "POS software is the program that runs the till: it rings up sales, works out tax and discounts, prints receipts and keeps the record of every sale for stock and reports.",
    },
    {
      q: "What is a cloud-based POS system?",
      a: "A POS that keeps your data online, so you can see sales from anywhere and lose nothing if a computer breaks. The best ones also keep billing offline and sync later.",
    },
    {
      q: "Can I use a POS system on my phone?",
      a: "Yes. Many POS systems, including Tajir Point, have Android apps for billing, taking orders and checking sales.",
    },
    {
      q: `Can I try ${BRAND_NAME} before paying?`,
      a: `Yes. ${BRAND_NAME} has a 14-day free trial with no card, and the apps are free to download.`,
    },
  ],
  links: [
    {
      label: "Tajir Point POS in Pakistan",
      href: "/pk",
      note: "Urdu, khata and offline billing for Pakistani shops",
    },
    {
      label: "Restaurant POS",
      href: "/business/restaurants",
      note: "Tables, kitchen display, waiter app and online orders",
    },
    {
      label: "Downloads",
      href: "/downloads",
      note: "The desktop app for Windows and Mac, and the Android apps",
    },
    {
      label: "Get a call back",
      href: "/get-a-call",
      note: "Ask whether a POS fits your shop",
    },
  ],
  related: [
    "best-pos-software-pakistan",
    "choose-restaurant-pos",
    "load-shedding-pos",
    "excel-to-pos",
  ],
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  og: {
    eyebrow: "Guide · POS basics",
    title: "What is a POS system?",
    sub: "What it does, cloud vs desktop vs Android, the hardware, and when you need one.",
    pills: ["Billing", "Stock", "Khata", "Reports"],
  },
};

export default guide;
