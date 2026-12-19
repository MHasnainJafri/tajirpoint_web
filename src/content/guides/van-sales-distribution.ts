import type { Guide } from "./types";
import { BRAND_NAME } from "@/lib/config/brand";

// Week 5 post (TP-607), 20 Dec 2026. Every Tajir Point claim is on the live
// site already:
// - /extensions/route-dispatch: trips with driver, vehicle and source
//   warehouse; stock checked before loading; opening cash for the driver;
//   sales per shop with cash and udhaar split, udhaar posted to the shop's
//   account; customer price lists and a price floor that needs permission;
//   payments, expenses (fuel, toll) and returns on the road, damaged/expired
//   written off; end-of-trip stock back to the warehouse, cash count with
//   full/part/no handover, shortfall on the driver's account; trip profit and
//   loss and udhaar reports; odometer and fuel with alerts; Driver role
//   created on install; a phone or tablet for each driver; any plan.
// - /business/distributors-wholesale: dealer price lists per customer group,
//   cartons/dozens/pieces, credit limits and ageing, warehouses and transfers;
//   FAQ: route dispatch free on every plan, on at sign-up for distribution
//   and wholesale (owner 20 Dec 2026; shop_provisioning.py).
// No prices (guides never carry prices).
const guide: Guide = {
  slug: "van-sales-distribution",
  category: "Distribution",
  title: "Van sales for distributors: load, sell and settle every trip",
  seoTitle: "Van Sales for Distributors: Every Trip",
  seoDescription:
    "How distributors can run van sales without losing stock or cash: loading lists, cash and udhaar at every shop, day-end checks and a profit figure per trip.",
  keywords: [
    "van sales software",
    "distribution software Pakistan",
    "route sales app",
    "order booker app",
    "driver cash reconciliation",
    "distributor udhaar",
  ],
  summary:
    "Every morning a van leaves full of stock and every evening it comes back with cash, udhaar slips and leftovers. Here is a simple system to make sure all of it adds up, every day.",
  shortAnswer:
    "Treat each van trip as a small shop that opens in the morning and closes at night. Write down what was loaded, record every sale at each shop with the cash and udhaar parts split, then at day end check returned stock and counted cash against what the records say. Any gap is visible the same evening, per driver and per trip.",
  keyPoints: [
    "Where distributors lose money on the route",
    "The four checkpoints of a well-run trip",
    "How to handle udhaar given on the road",
    "Daily checks that take ten minutes",
  ],
  sections: [
    {
      id: "where-money-goes",
      heading: "Where does a distributor lose money on the route?",
      blocks: [
        {
          type: "p",
          text: "Flour mills, FMCG and drinks distributors and wholesalers all run on the same daily loop: load a vehicle, sell to shops along a route, collect what you can and come back. The loop is simple; the leaks are in the gaps between steps.",
        },
        {
          type: "table",
          caption: "Common leaks on a van route",
          head: ["Leak", "How it happens", "What stops it"],
          rows: [
            [
              "Loading",
              "Nobody writes down exactly what went on the van",
              "A loading list per trip, checked against the warehouse",
            ],
            [
              "Cash",
              "Driver returns short and the reason changes daily",
              "Expected cash worked out from the day's records",
            ],
            [
              "Udhaar",
              "Credit lives in the driver's notebook",
              "Each credit sale posted to that shop's account",
            ],
            [
              "Prices",
              "Discounts given on the road without asking",
              "Price lists per customer and a floor price",
            ],
            [
              "Returns",
              "Damaged goods mixed back into stock",
              "Returns recorded per trip, damaged ones written off",
            ],
          ],
        },
        {
          type: "p",
          text: "None of these needs a big company to fix. They need the same few things written down every day, in the same way, by every driver.",
        },
      ],
    },
    {
      id: "checkpoints",
      heading: "The four checkpoints of a well-run trip",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**Load:** the trip has a driver, a vehicle and the warehouse it loads from. The loading list moves stock from the warehouse onto the vehicle, so the vehicle becomes a small warehouse of its own.",
            "**Opening cash:** any change or expense money given to the driver is recorded, so it can be counted back.",
            "**Each stop:** the driver records what the shop bought, how much was paid in cash and how much went on credit, plus any old balance collected and any goods taken back.",
            "**Close:** leftover stock goes back to the warehouse, the cash is counted against the expected figure, and the trip is closed.",
          ],
        },
        {
          type: "p",
          text: "If a trip skips a checkpoint, the evening numbers stop making sense. If all four happen, the day closes itself.",
        },
      ],
    },
    {
      id: "udhaar",
      heading: "Udhaar on the route: the biggest risk",
      blocks: [
        {
          type: "p",
          text: "Most distributors sell on credit to small shops; it is how the trade works. The danger is credit that only the driver knows about. If a driver leaves, so does the notebook.",
        },
        {
          type: "list",
          items: [
            "Split every sale into a **cash part** and an **udhaar part** at the shop, not later at the office.",
            "Post the udhaar part straight to the shop's own account, so the balance is the same for the owner, the office and the next driver.",
            "Set a **credit limit** for each shop and check the balance before selling again.",
            "Look at the ageing of balances every week: money owed for 60 or 90 days needs a call, not another delivery.",
          ],
        },
        {
          type: "note",
          tone: "info",
          title: "Same rules as a shop counter",
          text: "The rules for giving credit safely are the same on a route as at a counter. Our [digital khata guide](/guides/digital-khata) lists seven of them.",
        },
      ],
    },
    {
      id: "prices-returns",
      heading: "Prices, discounts and returns",
      blocks: [
        {
          type: "p",
          text: "Retailers, wholesalers and dealers usually pay different prices, and goods move in cartons, dozens and pieces. Keep a price list for each customer group so the driver never has to remember a rate. Set a floor price; anything below it should need permission from the office.",
        },
        {
          type: "p",
          text: "Returns need two buckets. Good stock goes back into the warehouse. Damaged or expired stock is written off and shown as a loss for that trip, so it does not quietly disappear into the next stock count.",
        },
      ],
    },
    {
      id: "day-end",
      heading: "The ten-minute day-end check",
      blocks: [
        {
          type: "p",
          text: "When the van comes back, do these checks before the driver goes home:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Count the leftover stock and send it back to the warehouse.",
            "Work out the expected cash: opening cash, plus cash sales and collections, minus trip expenses like fuel and tolls.",
            "Count the actual cash. Any shortfall goes on the driver's own account, the same day.",
            "Check the fuel and kilometres for the trip against what the vehicle normally uses.",
            "Look at the trip's profit: sales minus returns, cost of goods, expenses and any missing stock.",
          ],
        },
        {
          type: "p",
          text: "Done daily, this takes minutes. Done at the end of the month, it takes days and the reasons are gone. Do it with the driver standing there, so any question about a stop is answered while everyone still remembers it.",
        },
      ],
    },
    {
      id: "start-small",
      heading: "Start with one van, not the whole fleet",
      blocks: [
        {
          type: "p",
          text: "Changing how every driver works on the same day is how new systems fail. Pick one van, one reliable driver and one route, and run it the new way for two weeks while the others carry on as before.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Week 1:** load from a list, record every stop and do the day-end check, even if the numbers look messy.",
            "**Week 2:** compare that van's shortfalls, returns and udhaar with the other vans. The difference is usually obvious.",
            "**Then:** move the next driver over, with the first driver showing them how it works on the road.",
          ],
        },
        {
          type: "p",
          text: "Before the first trip, add your shops as customers with their opening udhaar balances, so the route starts from the right numbers. Drivers trust a system faster when the first balance they see matches their own notebook.",
        },
      ],
    },
    {
      id: "software",
      heading: "What software should do for a distributor",
      blocks: [
        {
          type: "p",
          text: `A spreadsheet can hold the loading list but not the stop-by-stop record. ${BRAND_NAME}'s [Route Dispatch add-on](/extensions/route-dispatch) follows the four checkpoints above:`,
        },
        {
          type: "list",
          items: [
            "Trips with a driver, vehicle and source warehouse, with stock checked before anything moves.",
            "Sales at each shop with the cash and udhaar parts split, customer price lists and a floor price that needs permission.",
            "Payments, fuel and toll expenses and returns recorded on the road, from a phone or tablet.",
            "End-of-trip stock return and cash count; any amount not handed over goes to the driver's account.",
            "A profit and loss for every trip, an udhaar report for every shop, and alerts when fuel use is far from normal.",
          ],
        },
        {
          type: "p",
          text: "Route Dispatch is free on every plan. Distribution and wholesale businesses get it switched on when they sign up; anyone else can switch it on from the Add-ons page. Switching it on also creates a Driver role, so drivers see their trips and nothing else in the back office.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Do my drivers need a computer?",
      a: "No. Each driver needs a phone or tablet to record sales, payments, expenses and returns at each stop.",
    },
    {
      q: "Can different shops pay different prices?",
      a: "Yes. Keep a price list per customer group (retailer, wholesaler, dealer) and the right price applies. A price below your floor needs permission.",
    },
    {
      q: "What happens if the driver comes back short?",
      a: "The counted cash is compared with the expected cash for the trip. You choose a full, part or no handover, and any amount not handed over is written to the driver's own account.",
    },
    {
      q: "Does route dispatch cost extra?",
      a: "No. It is free on every plan, including the 14-day free trial. Distribution and wholesale businesses get it switched on at sign-up.",
    },
    {
      q: "Can I see if a trip made money?",
      a: "Yes. Each trip has its own profit and loss: sales, returns, cost of goods, expenses and any stock that went missing.",
    },
  ],
  links: [
    {
      label: "Route Dispatch add-on",
      href: "/extensions/route-dispatch",
      note: "Trips, loading, cash and udhaar per stop",
    },
    {
      label: "Distribution software",
      href: "/business/distributors-wholesale",
      note: "Price lists, warehouses, credit control",
    },
    { label: "Digital khata", href: "/features/khata", note: "Credit limits and statements" },
    { label: "Get a call back", href: "/get-a-call", note: "We walk you through a trip" },
  ],
  related: ["digital-khata", "stock-counting", "kiryana-store-software"],
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  og: {
    eyebrow: "Guide · Distributors",
    title: "Van sales: load, sell and settle every trip",
    sub: "Loading lists, cash and udhaar per shop, and a ten-minute day-end check.",
    pills: ["Van sales", "Udhaar", "Day-end", "Free add-on"],
  },
};

export default guide;
