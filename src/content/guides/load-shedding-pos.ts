import type { Guide } from "./types";
import { BRAND_NAME } from "@/lib/config/brand";

// Week-3 post (TP-607), 19 Dec 2026. General advice for shops and restaurants
// in Pakistan when the power or the internet goes. No load-shedding hours or
// tariffs are quoted, so no official source is needed.
// TajirPoint claims, all already on the live site (checked 19 Dec 2026):
//  - /features/offline: sales saved on the device first, sync automatically,
//    no duplicates, each device keeps its own queue, no time limit offline,
//    clear on-screen status, works across web, desktop and Android
//    (web app: src/core/db + src/core/offline/registerAppShell.ts)
//  - /pk/restaurants: the desktop app for Windows and Mac keeps every till
//    taking orders offline; kitchen screens keep working over the shop Wi-Fi
//    through the desktop till; online orders need the internet, so keep
//    mobile data or a backup line on the Order Desk tablet
//  - /downloads: desktop app for Windows 10/11 and macOS 10.15+
const guide: Guide = {
  slug: "load-shedding-pos",
  category: "Choosing a POS",
  title: "Load-shedding and your shop: keep selling when the power or internet goes",
  seoTitle: "Load-Shedding: Keep Your Shop Selling",
  seoDescription:
    "How shops and restaurants in Pakistan keep billing through load-shedding and internet cuts: an offline POS, UPS sizing, backup internet and an outage drill.",
  keywords: [
    "load shedding shop",
    "offline POS Pakistan",
    "POS without internet",
    "UPS for POS",
    "restaurant power cut",
    "billing during load shedding",
  ],
  summary:
    "Power cuts and dead internet are part of running a shop in Pakistan. With the right till, a small UPS and a short plan, the counter never has to stop.",
  shortAnswer:
    "To keep selling through load-shedding, use a POS that saves sales on the device and syncs later, put the till, receipt printer and internet router on a UPS, keep a mobile data backup for online orders, and agree a short outage routine with staff. Then a power cut or a dead line costs you nothing at the counter.",
  keyPoints: [
    "What really stops when the power or the internet goes",
    "How an offline POS keeps billing and syncs safely later",
    "Which devices to put on the UPS, and how to size it",
    "A five-minute outage routine for staff",
  ],
  sections: [
    {
      id: "what-stops",
      heading: "What actually stops during a power cut?",
      blocks: [
        {
          type: "p",
          text: "Two different things can fail: **power** and **internet**. They often go together, because the router loses power too, but they need different fixes.",
        },
        {
          type: "table",
          caption: "What fails, what it stops, and the fix",
          head: ["What fails", "What it stops", "The fix"],
          rows: [
            [
              "Power to the counter",
              "The till PC, receipt printer and cash drawer",
              "A UPS for the counter devices",
            ],
            [
              "Power to the router",
              "Internet for every device in the shop",
              "Put the router on the UPS too",
            ],
            [
              "Internet line (power still on)",
              "Online POS screens, card machines on Wi-Fi, online orders",
              "An offline POS, plus mobile data as a backup",
            ],
            [
              "Both for hours",
              "Everything without a battery",
              "Offline POS on a laptop or Android till, a bigger UPS or generator",
            ],
          ],
        },
        {
          type: "p",
          text: "The expensive mistake is a POS that only works online. Then even a short internet drop leaves a queue at the counter while staff write bills by hand, and those paper bills rarely all make it into the system later.",
        },
      ],
    },
    {
      id: "offline-pos",
      heading: "How an offline POS keeps billing",
      blocks: [
        {
          type: "p",
          text: "An offline POS writes every sale to the device first, then sends it to the cloud when the connection is back. The cashier bills exactly as normal and does not need to know whether the internet is up.",
        },
        {
          type: "list",
          items: [
            "**Sales are saved on the device first**, so nothing is lost when the line drops.",
            "**Sync happens on its own** when the internet returns, without anyone pressing a button.",
            "**Each sale is posted once.** A good system never makes duplicate sales when it catches up.",
            "**Several tills offline at once** each keep their own queue and merge cleanly later.",
            "**The screen shows the status**, so staff can see they are offline and how many sales are waiting.",
          ],
        },
        {
          type: "p",
          text: `${BRAND_NAME} works this way on the web, the desktop app and Android, with no time limit offline. In a restaurant, the desktop till for Windows and Mac keeps taking orders, and kitchen screens keep working over the shop Wi-Fi through that till. [See how offline selling works](/features/offline).`,
        },
        {
          type: "note",
          tone: "info",
          title: "Test it before you buy",
          text: "In any demo, ask to switch the Wi-Fi off and make three sales. Then switch it on and check that exactly three sales arrive in the reports. It takes two minutes and tells you more than any brochure.",
        },
      ],
    },
    {
      id: "what-still-needs-internet",
      heading: "What still needs the internet",
      blocks: [
        {
          type: "p",
          text: "Some things cannot work offline, whatever POS you use, because they depend on someone else's server:",
        },
        {
          type: "list",
          items: [
            "**Online orders** from your website or apps cannot reach you until you are connected.",
            "**Card machines and wallet payments** need their own network. Many card machines have a SIM, so check yours.",
            "**Live reports on your phone** at home show offline sales only after the shop syncs.",
            "**Tax reporting** that must be sent in real time needs a working line. If your province or FBR requires it, ask your POS provider what happens to bills made during an outage.",
          ],
        },
        {
          type: "p",
          text: "For online orders, keep a mobile data connection or a backup line on the tablet that receives them. A cheap data SIM in a phone hotspot is often enough.",
        },
      ],
    },
    {
      id: "ups",
      heading: "Which devices go on the UPS, and how big?",
      blocks: [
        {
          type: "p",
          text: "A UPS for the counter is small and cheap compared with an hour of lost sales. Put only what you need to sell on it:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "The till: a PC, a laptop (its own battery already helps) or an Android till.",
            "The receipt printer. Thermal printers use little power except while printing.",
            "The internet router or modem.",
            "In a restaurant, the kitchen screen or kitchen printer if orders go to the kitchen.",
          ],
        },
        {
          type: "p",
          text: "To size it, add up the watts printed on each device's label or adapter, then pick a UPS with comfortably more capacity than that total, and enough battery for your usual cut. The seller can tell you the backup time for your total load. Leave out heaters, kettles and air conditioners: they drain a UPS in minutes.",
        },
        {
          type: "note",
          tone: "warn",
          title: "Batteries wear out",
          text: "UPS and laptop batteries lose capacity every year. Test the backup once a month by switching the mains off during a quiet hour, and replace the battery when it no longer covers your usual cut.",
        },
      ],
    },
    {
      id: "routine",
      heading: "A five-minute outage routine for staff",
      blocks: [
        {
          type: "p",
          text: "Write this on a card next to the till, so nobody has to think when the lights go:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Keep billing on the till as normal. Do not switch to paper unless the till itself is off.",
            "If card payments fail, ask for cash or a wallet transfer, and note the transfer reference.",
            "Switch the order tablet to mobile data so online orders keep coming in.",
            "If you must write a paper bill, number it and enter it in the POS as soon as the till is back.",
            "When power returns, check the till shows it is back online and the waiting sales have gone through.",
          ],
        },
        {
          type: "p",
          text: "At the end of the day, count the cash drawer against the POS as usual. If the numbers match on outage days too, your setup works.",
        },
      ],
    },
    {
      id: "after",
      heading: "After the outage: a quick check",
      blocks: [
        {
          type: "p",
          text: "Once the line is back, take one minute to confirm nothing went missing. Check that the till no longer shows waiting sales, open today's sales report and see that the outage hours have sales in them, and compare the number of paper bills, if any, with what was entered later. Doing this on the day is easy; finding a gap a week later is not.",
        },
      ],
    },
    {
      id: "choosing",
      heading: "Questions to ask any POS provider",
      blocks: [
        {
          type: "list",
          items: [
            "Does the till keep selling with no internet, and for how long?",
            "Are offline sales saved on the device, and what stops duplicates when it syncs?",
            "Which devices work offline: browser, desktop app, Android?",
            "In a restaurant, do kitchen tickets or the kitchen screen still work offline?",
            "What happens to tax reporting for bills made while offline?",
          ],
        },
        {
          type: "p",
          text: "Our [restaurant POS checklist](/guides/choose-restaurant-pos) and [comparison of POS software in Pakistan](/guides/best-pos-software-pakistan) cover the rest of what to check.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can a POS work without internet?",
      a: "Yes, if it is built to. An offline POS saves each sale on the device and syncs when the connection returns. A POS that only runs in the cloud stops when the line drops.",
    },
    {
      q: "Will I lose sales made during load-shedding?",
      a: "Not with an offline POS on a device that has power. Sales are saved on the device and sent later. Without a UPS or a battery, a desktop PC switches off and you lose any sale not yet saved.",
    },
    {
      q: "What size UPS do I need for a POS?",
      a: "Add up the watts of the till, receipt printer and router, choose a UPS with comfortably more capacity, and ask the seller for the backup time at that load. Keep heaters and kettles off it.",
    },
    {
      q: "Do online orders work during an internet cut?",
      a: "No. Online orders need the internet to reach you. Keep mobile data or a backup line on the tablet that receives them.",
    },
    {
      q: `Does ${BRAND_NAME} work offline?`,
      a: `Yes. ${BRAND_NAME} keeps billing on the web, the desktop app and Android with no internet, and syncs on its own when the line is back, with no duplicate sales.`,
    },
  ],
  links: [
    {
      label: "Offline POS",
      href: "/features/offline",
      note: "How sales are saved on the device and synced later",
    },
    {
      label: "Restaurant POS in Pakistan",
      href: "/pk/restaurants",
      note: "Offline tills, kitchen screens over shop Wi-Fi",
    },
    {
      label: "Downloads",
      href: "/downloads",
      note: "The desktop app for Windows and Mac, and the Android apps",
    },
    {
      label: "Get a call back",
      href: "/get-a-call",
      note: "Ask how your shop would run through an outage",
    },
  ],
  related: [
    "best-pos-software-pakistan",
    "choose-restaurant-pos",
    "restaurant-opening-checklist",
    "digital-khata",
  ],
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  og: {
    eyebrow: "Guide · Load-shedding",
    title: "Keep selling when the power or internet goes.",
    sub: "Offline POS, UPS sizing, backup internet and a five-minute outage routine.",
    pills: ["Offline POS", "UPS", "Backup internet", "Outage drill"],
  },
};

export default guide;
