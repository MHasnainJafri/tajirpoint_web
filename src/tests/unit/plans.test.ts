import { afterEach, describe, expect, it, vi } from "vitest";
import {
  annualAmount,
  annualMonthsSaved,
  formatPkr,
  getPricing,
  hasPkrPrices,
  hasLimits,
  isContactSalesPlan,
  isFreePlan,
  planNames,
  planPriceLabel,
  planSummary,
  pkrAmount,
  regionalLabels,
  restaurantPlans,
  retailPlans,
  type MarketingPlan,
} from "@/lib/api/plans";

/** What production returned on 11 Oct 2026 (before the relaunch backend). */
const OLD_SHAPE = {
  trial_days: 90,
  plans: [
    {
      id: "1",
      name: "Basic",
      tier: "basic",
      tagline: "Everything you need to start selling, free",
      price: "Free",
      price_amount: "0.0000",
      currency_code: "USD",
      annual_price: "0.0000",
      is_priced: false,
      bullets: ["Full POS & receipts"],
      cta: "Start free",
      highlighted: false,
    },
    {
      id: "2",
      name: "Pro",
      tier: "basic",
      tagline: "For a growing business",
      price: "$29",
      price_amount: "29.0000",
      currency_code: "USD",
      annual_price: "290.0000",
      is_priced: true,
      bullets: ["Everything in Basic"],
      cta: "Choose Pro",
      highlighted: false,
    },
    {
      id: "3",
      name: "Business",
      tier: "silver",
      tagline: "For businesses with several branches",
      price: "$79",
      price_amount: "79.0000",
      currency_code: "USD",
      annual_price: "790.0000",
      is_priced: true,
      bullets: ["Everything in Pro"],
      cta: "Choose Business",
      highlighted: true,
    },
    {
      id: "4",
      name: "Enterprise",
      tier: "gold",
      tagline: "Chains and franchises",
      price: "Custom",
      price_amount: "0.0000",
      currency_code: "USD",
      annual_price: "0.0000",
      is_priced: false,
      bullets: ["Tailored pricing"],
      cta: "Contact us",
      highlighted: false,
    },
  ],
};

/** The relaunch shape from CONTRACT.md (only keys added). */
const NEW_SHAPE = {
  plans: [
    {
      ...OLD_SHAPE.plans[0],
      name: "Light",
      tagline: "Free for 3 months — everything to open your shop",
      free_period_days: 90,
      price_display: "Free for 3 months",
      limits: { shops: 1, users: 2, products: 30, orders_per_day: 100, warehouses: 1 },
      extensions_restricted: true,
      not_included: ["AI phone ordering", "WhatsApp ordering"],
    },
    {
      ...OLD_SHAPE.plans[1],
      name: "Shop",
      free_period_days: null,
      price_display: null,
      limits: { shops: 1, users: 5, products: null, orders_per_day: null, warehouses: 1 },
      extensions_restricted: false,
      not_included: [],
    },
    {
      ...OLD_SHAPE.plans[2],
      free_period_days: null,
      limits: { shops: 5, users: 20, products: null, orders_per_day: null, warehouses: 5 },
      extensions_restricted: false,
    },
    { ...OLD_SHAPE.plans[3], limits: null },
  ],
};

function mockFetch(body: unknown, ok = true) {
  return vi.spyOn(globalThis, "fetch").mockResolvedValue({
    ok,
    json: async () => body,
  } as Response);
}

afterEach(() => vi.restoreAllMocks());

describe("getPricing", () => {
  // Owner 20 Nov 2026: the free trial is gone, so getPricing() drops the free
  // plan (Basic / Light) and any bullet that points at Light, even while the
  // backend still sends them. isFreePlan() is checked on the raw rows.
  it("parses the old production shape and hides the free plan", async () => {
    mockFetch(OLD_SHAPE);
    const pricing = await getPricing();
    expect(pricing?.plans.map((p) => p.name)).toEqual(["Pro", "Business", "Enterprise"]);
    const basic = OLD_SHAPE.plans[0] as unknown as MarketingPlan;
    const [pro, business, enterprise] = pricing!.plans as [
      MarketingPlan,
      MarketingPlan,
      MarketingPlan,
    ];
    expect(isFreePlan(basic)).toBe(true);
    expect(isFreePlan(pro)).toBe(false); // priced, even though tier is "basic"
    expect(isContactSalesPlan(enterprise)).toBe(true);
    expect(isContactSalesPlan(basic)).toBe(false);
    expect(planPriceLabel(basic)).toBe("Free");
    expect(hasLimits(pricing!.plans)).toBe(false);
    expect(annualAmount(business)).toBe(790);
    expect(annualMonthsSaved(business)).toBe(2);
    expect(annualAmount(enterprise)).toBeNull();
  });

  it("parses the relaunch shape and hides the free Light plan", async () => {
    mockFetch({
      plans: [
        NEW_SHAPE.plans[0],
        {
          ...NEW_SHAPE.plans[1],
          bullets: ["Everything in Light, no time limit", "Unlimited products"],
        },
        ...NEW_SHAPE.plans.slice(2),
      ],
    });
    const pricing = await getPricing();
    const light = NEW_SHAPE.plans[0] as unknown as MarketingPlan;
    const [shop, , enterprise] = pricing!.plans as [MarketingPlan, MarketingPlan, MarketingPlan];
    expect(isFreePlan(light)).toBe(true);
    expect(planPriceLabel(light)).toBe("Free for 3 months");
    expect(pricing!.plans.map((p) => p.name)).toEqual(["Shop", "Business", "Enterprise"]);
    expect(planPriceLabel(shop)).toBe("$29");
    expect(shop.limits?.products).toBeNull();
    expect(shop.bullets).toEqual(["Unlimited products"]);
    expect(hasLimits(pricing!.plans)).toBe(true);
    expect(isContactSalesPlan(enterprise)).toBe(true);
    expect(planSummary(pricing!.plans)).toBe(
      "Shop $29/month, Business $79/month, Enterprise Custom"
    );
    expect(planNames(pricing!.plans)).toBe("Shop, Business and Enterprise");
  });

  it("treats a free plan with free_period_days as free even if its tier changes", async () => {
    const row = { ...NEW_SHAPE.plans[0], tier: "silver" } as unknown as MarketingPlan;
    expect(isFreePlan(row)).toBe(true);
    // A catalogue holding only the free plan has nothing to show.
    mockFetch({ plans: [row] });
    expect(await getPricing()).toBeNull();
  });

  it("returns null on errors, bad shapes and empty catalogues", async () => {
    mockFetch({}, false);
    expect(await getPricing()).toBeNull();
    vi.restoreAllMocks();
    mockFetch({ plans: [{ id: 1 }] });
    expect(await getPricing()).toBeNull();
    vi.restoreAllMocks();
    mockFetch({ plans: [] });
    expect(await getPricing()).toBeNull();
    vi.restoreAllMocks();
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("offline"));
    expect(await getPricing()).toBeNull();
  });

  it("summarises nothing when there are no plans", () => {
    expect(planSummary(null)).toBeNull();
    expect(planNames([])).toBeNull();
  });
});

describe("PKR prices (TP-491)", () => {
  const usdOnly = OLD_SHAPE.plans[2] as unknown as MarketingPlan;
  const withPkr = {
    ...OLD_SHAPE.plans[2],
    pkr_monthly_price: "4500.0000",
    pkr_annual_price: "45000.0000",
    pkr_currency_code: "PKR",
  } as unknown as MarketingPlan;

  it("reads the PKR price per cadence only when the API sends one", () => {
    expect(pkrAmount(withPkr, "monthly")).toBe(4500);
    expect(pkrAmount(withPkr, "annual")).toBe(45000);
    expect(pkrAmount(usdOnly, "monthly")).toBeNull();
    expect(pkrAmount(usdOnly, "annual")).toBeNull();
    expect(hasPkrPrices([usdOnly])).toBe(false);
    expect(hasPkrPrices([usdOnly, withPkr])).toBe(true);
  });

  it("never shows PKR on an unpriced plan or a zero price", () => {
    const free = { ...withPkr, is_priced: false } as MarketingPlan;
    expect(pkrAmount(free, "monthly")).toBeNull();
    const zero = { ...withPkr, pkr_annual_price: "0" } as MarketingPlan;
    expect(pkrAmount(zero, "annual")).toBeNull();
  });

  it("formats like the backend does", () => {
    expect(formatPkr(4500)).toBe("Rs 4,500");
    expect(formatPkr(45000.5)).toBe("Rs 45,000.50");
  });

  it("parses through getPricing without the PKR keys and with them", async () => {
    mockFetch({
      plans: [
        OLD_SHAPE.plans[2],
        {
          ...OLD_SHAPE.plans[2],
          id: "9",
          pkr_monthly_price: "4500.0000",
          pkr_currency_code: "PKR",
        },
      ],
    });
    const pricing = await getPricing();
    expect(pricing?.plans[0]?.pkr_monthly_price).toBeUndefined();
    expect(pricing?.plans[1]?.pkr_monthly_price).toBe("4500.0000");
    vi.restoreAllMocks();
  });
});

describe("the price list of 30 Dec 2026", () => {
  const plan = (over: Partial<MarketingPlan>): MarketingPlan => ({
    id: "x",
    name: "Shop",
    tier: "basic",
    tagline: "",
    price: "$29",
    price_amount: "29",
    currency_code: "USD",
    annual_price: "290",
    is_priced: true,
    bullets: [],
    cta: "",
    highlighted: false,
    audience: "shop",
    card_checkout: true,
    ...over,
  });
  const cafe = plan({
    name: "Restaurant Basic",
    price: "$39",
    audience: "food",
    card_checkout: false,
    regional_prices: { low: "19", gulf: "39", high: "49" },
  });
  const old = plan({ name: "Enterprise", audience: undefined, card_checkout: undefined });

  it("keeps restaurant plans and shop plans apart", () => {
    expect(retailPlans([plan({}), cafe, old]).map((p) => p.name)).toEqual(["Shop", "Enterprise"]);
    expect(restaurantPlans([plan({}), cafe, old]).map((p) => p.name)).toEqual(["Restaurant Basic"]);
    expect(restaurantPlans(null)).toEqual([]);
  });

  it("shows a country's own price only where no card can buy the plan", () => {
    expect(regionalLabels(cafe)).toEqual({ low: "$19", gulf: "$39", high: "$49" });
    expect(regionalLabels(plan({ regional_prices: { high: "39" } }))).toBeNull();
    expect(regionalLabels(old)).toBeNull();
  });

  it("never quotes one dollar price for a plan that has several", () => {
    expect(planSummary([plan({}), cafe])).toBe("Shop $29/month");
    expect(planSummary([cafe])).toBeNull();
  });
});
