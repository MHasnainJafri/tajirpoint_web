/**
 * Structure for the marketing pages: ids, icon names, ordering, and the
 * layout-affecting flags. All human copy is keyed by these ids in
 * `messages/*.json` — nothing here is translated.
 *
 * The one exception is the product-mock data further down (invoice numbers,
 * amounts, party names). Those live inside simulated app screenshots, so they
 * are chrome rather than prose and are deliberately not translated.
 */

import { isPageShown } from "@/lib/config/pages";

/* ── Industries ───────────────────────────────────────────────────── */

export const VERTICALS = [
  { id: "retail", icon: "store" },
  { id: "restaurants", icon: "utensils" },
  { id: "electronics", icon: "phone" },
  { id: "pharmacies", icon: "pill" },
  { id: "distribution", icon: "truck" },
  { id: "services", icon: "calendar" },
] as const;

export type VerticalId = (typeof VERTICALS)[number]["id"];

/* ── Feature deep-dives ───────────────────────────────────────────── */

/**
 * The seven `/features/*` pages, split the way the nav mega-menu groups them.
 * `id` keys the `nav.megaFeatures.items.*` and `footer.links.*` translations,
 * so renaming one here means renaming it in all three message files.
 */
const ALL_FEATURES = [
  { id: "billing", icon: "pos", href: "/features/billing", group: "money" },
  { id: "khata", icon: "ledgerbook", href: "/features/khata", group: "money" },
  { id: "accounting", icon: "calculator", href: "/features/accounting", group: "money" },
  { id: "eInvoicing", icon: "receipt", href: "/features/e-invoicing", group: "money" },
  { id: "inventory", icon: "warehouse", href: "/features/inventory", group: "ops" },
  { id: "offline", icon: "refresh", href: "/features/offline", group: "ops" },
  { id: "vanSales", icon: "truck", href: "/features/van-sales", group: "ops" },
] as const;

export type FeatureId = (typeof ALL_FEATURES)[number]["id"];

/** The feature pages this build has (src/lib/config/pages.ts). */
export const FEATURES = ALL_FEATURES.filter((f) => isPageShown(f.href));

/** Each industry section names its feature-grid entries by index. */
export const VERTICAL_FEATURE_COUNT = 6;
export const VERTICAL_CHIP_COUNT = 4;

/* ── Extension marketplace ────────────────────────────────────────── */

export const EXTENSION_CATEGORIES = [
  "verticals",
  "payments",
  "accounting",
  "compliance",
  "ecommerce",
  "shipping",
  "customer",
] as const;

export type ExtensionCategory = (typeof EXTENSION_CATEGORIES)[number];

/** `note` keys map to `extensions.notes.*` — omitted when there is no badge. */
const ALL_EXTENSIONS = [
  { id: "restaurant", icon: "extension-restaurant", cat: "verticals" },
  { id: "route-dispatch", icon: "extension-route-dispatch", cat: "verticals" },
  { id: "pharmacy", icon: "extension-pharmacy", cat: "verticals" },
  { id: "hr-payroll", icon: "extension-hr-payroll", cat: "verticals" },
  { id: "cloud-kitchen", icon: "extension-cloud-kitchen", cat: "verticals" },
  { id: "website-builder", icon: "extension-website-builder", cat: "verticals" },

  { id: "stripe", icon: "brand-stripe", cat: "payments" },
  { id: "jazzcash", icon: "brand-jazzcash", cat: "payments", note: "soon" },
  { id: "easypaisa", icon: "brand-easypaisa", cat: "payments", note: "soon" },
  { id: "hblpay", icon: "brand-hbl", cat: "payments", note: "soon" },
  { id: "paypal", icon: "brand-paypal", cat: "payments" },
  { id: "razorpay", icon: "brand-razorpay", cat: "payments", note: "soon" },
  { id: "square", icon: "brand-square", cat: "payments", note: "soon" },

  { id: "accounting-gl", icon: "extension-accounting-gl", cat: "accounting" },
  { id: "cash-management", icon: "extension-cash-management", cat: "accounting" },
  { id: "quickbooks", icon: "brand-quickbooks", cat: "accounting", note: "soon" },

  { id: "fbr", icon: "brand-fbr", cat: "compliance", note: "soon" },
  { id: "age-verification", icon: "extension-age-verification", cat: "compliance", note: "soon" },

  { id: "shopify", icon: "brand-shopify", cat: "ecommerce", note: "soon" },
  { id: "woocommerce", icon: "brand-woocommerce", cat: "ecommerce", note: "soon" },
  { id: "magento", icon: "brand-magento", cat: "ecommerce", note: "soon" },
  { id: "wix", icon: "brand-wix", cat: "ecommerce", note: "soon" },
  { id: "bigcommerce", icon: "brand-bigcommerce", cat: "ecommerce", note: "soon" },

  { id: "leopards", icon: "brand-leopards", cat: "shipping", note: "soon" },
  { id: "tcs", icon: "brand-tcs", cat: "shipping", note: "soon" },
  { id: "postex", icon: "brand-postex", cat: "shipping", note: "soon" },

  { id: "customer-portal", icon: "extension-customer-portal", cat: "customer" },
  {
    id: "delivery-aggregator",
    icon: "extension-delivery-aggregator",
    cat: "customer",
    note: "soon",
  },
  { id: "coupons", icon: "extension-coupons", cat: "customer" },
  { id: "time-promos", icon: "extension-time-promos", cat: "customer" },
  { id: "whatsapp-ai", icon: "brand-whatsapp", cat: "customer", note: "soon" },
] as const satisfies ReadonlyArray<{
  id: string;
  icon: string;
  cat: ExtensionCategory;
  note?: string;
}>;

/**
 * The backend catalogue slug (`/extensions/<slug>` detail page) for each id
 * above whose id differs from it. Ids not listed use their own id as slug.
 */
const EXTENSION_SLUG_OVERRIDES: Partial<Record<(typeof ALL_EXTENSIONS)[number]["id"], string>> = {
  pharmacy: "pharmacy-pack",
  "hr-payroll": "hrm",
  stripe: "stripe-payments",
  jazzcash: "jazzcash-payments",
  easypaisa: "easypaisa-payments",
  hblpay: "hbl-payments",
  paypal: "paypal-payments",
  razorpay: "razorpay-payments",
  square: "square-payments",
  "accounting-gl": "accounting-gl",
  quickbooks: "quickbooks-accounting",
  fbr: "fbr-integration",
  shopify: "shopify-sync",
  woocommerce: "woocommerce-sync",
  magento: "magento-sync",
  wix: "wix-sync",
  bigcommerce: "bigcommerce-sync",
  leopards: "courier-leopards",
  tcs: "courier-tcs",
  postex: "courier-postex",
  "time-promos": "time-promotions",
};

/** The backend catalogue slug for a marketplace id, e.g. "stripe" → "stripe-payments". */
export function extensionSlug(id: string): string {
  return EXTENSION_SLUG_OVERRIDES[id as keyof typeof EXTENSION_SLUG_OVERRIDES] ?? id;
}

/** The add-on detail page for a marketplace id, e.g. "stripe" → "/extensions/stripe-payments". */
export function extensionHref(id: string): string {
  return `/extensions/${extensionSlug(id)}`;
}

/** The marketplace entries whose page this build has (src/lib/config/pages.ts). */
export const EXTENSIONS = ALL_EXTENSIONS.filter((e) => isPageShown(extensionHref(e.id)));

export const EXTENSION_COUNT = EXTENSIONS.length; // 31 on tajirpoint.com

/* ── Landing: "one platform instead of five tools" ────────────────── */

export const REPLACES = [
  { id: "till", icon: "printer" },
  { id: "register", icon: "book" },
  { id: "spreadsheet", icon: "spreadsheet" },
  { id: "accountant", icon: "calculator" },
  { id: "chat", icon: "chat" },
] as const;

/* ── Landing: bento differentiators ──────────────────────────────── */

export const BENTO = [
  { id: "offline", featured: true },
  { id: "accounting", featured: false },
  { id: "inventory", featured: false },
  { id: "distribution", featured: false },
  { id: "storefront", featured: false },
  { id: "security", featured: false },
] as const;

/* ── Landing: credit-ledger deep dive ─────────────────────────────── */

export const LEDGER_FEATURES = [
  { id: "customer-ledgers", icon: "book" },
  { id: "credit-limits", icon: "cash" },
  { id: "aging", icon: "chart" },
  { id: "supplier-ledgers", icon: "truck" },
] as const;

/* ── Landing: "in the box" capability buckets ─────────────────────── */

export const BUCKETS = [
  { id: "sell", num: "01", icon: "printer", featured: false, chips: 4 },
  { id: "inventory", num: "02", icon: "package", featured: true, chips: 4 },
  { id: "sales", num: "03", icon: "percent", featured: false, chips: 4 },
  { id: "purchases", num: "04", icon: "bag", featured: false, chips: 3 },
  { id: "dispatch", num: "05", icon: "route", featured: false, chips: 3 },
  { id: "money", num: "06", icon: "bank", featured: false, chips: 4 },
] as const;

/* ── Landing: how it works ────────────────────────────────────────── */

export const STEPS = ["import", "install", "connect", "sell"] as const;

/* ── Landing: the strip under the hero ────────────────────────────── */

/** Five capabilities, stated plainly, immediately under the fold. */
export const HERO_STRIP = [
  { id: "billing", icon: "barcode" },
  { id: "inventory", icon: "package" },
  { id: "reports", icon: "chart" },
  { id: "offline", icon: "refresh" },
  { id: "multistore", icon: "store" },
] as const;

/* ── Landing: hero mode switcher ──────────────────────────────────── */

/**
 * The tabs under the hero headline. Each one swaps the copy and the screen
 * inside the device frame, so a visitor sees their own trade in the first
 * screenful. `href` points at the matching /solutions page — every panel is
 * rendered (hidden ones included) so those links stay crawlable.
 *
 * The screen for each mode is a `<Shot>` slot named `pos-<id>`; retail falls
 * back to the coded POS mock until a real screenshot is dropped in.
 */
export const HERO_MODES = [
  { id: "retail", href: "/business/grocery-kiryana" },
  { id: "restaurants", href: "/business/restaurants" },
  { id: "electronics", href: "/business/electronics-mobile" },
  { id: "distribution", href: "/business/distributors-wholesale" },
  { id: "all", href: "/solutions" },
] as const;

export type HeroModeId = (typeof HERO_MODES)[number]["id"];

/** The device screens share one aspect so switching tabs never shifts layout. */
export const HERO_SCREEN_RATIO = "1857/911";

/* ── Landing: stats rail ──────────────────────────────────────────── */

export const STATS = [
  { id: "extensions", n: EXTENSION_COUNT, suffix: "" },
  { id: "platforms", n: 3, suffix: "" },
  { id: "languages", n: 3, suffix: "" },
  { id: "reports", n: 30, suffix: "+" },
] as const;

/* ── Landing: pricing ─────────────────────────────────────────────── */

export const PLANS = [
  { id: "starter", popular: false, feats: 5 },
  { id: "growth", popular: true, feats: 6 },
  { id: "enterprise", popular: false, feats: 4 },
] as const;

/* ── Landing: FAQ ─────────────────────────────────────────────────── */

export const FAQS = [
  "offline",
  "accountant",
  "platforms",
  "languages",
  "extensions",
  "migrate",
] as const;

/* ── Landing: integration marquee (brand names — not translated) ──── */

export const MARQUEE_BRANDS = [
  "Stripe",
  "Shopify",
  "QuickBooks",
  "WooCommerce",
  "JazzCash",
  "Razorpay",
  "Square",
  "PayPal",
  "Magento",
  "Wix",
  "BigCommerce",
  "Easypaisa",
  "HBLPay",
  "WhatsApp",
  "Foodpanda",
  "Talabat",
  "Careem",
] as const;

/* ── Nav: extensions mega menu ────────────────────────────────────── */

const ALL_MEGA_EXT_VERTICALS = [
  "restaurant",
  "route-dispatch",
  "pharmacy",
  "hr-payroll",
  "cloud-kitchen",
  "website-builder",
] as const;

export const MEGA_EXT_VERTICALS = ALL_MEGA_EXT_VERTICALS.filter((id) =>
  isPageShown(extensionHref(id))
);

const ALL_MEGA_EXT_PAYMENTS = [
  { id: "stripe", icon: "brand-stripe", live: true },
  { id: "jazzcash", icon: "brand-jazzcash", live: true },
  { id: "easypaisa", icon: "brand-easypaisa", live: false },
  { id: "hblpay", icon: "brand-hbl", live: false },
  { id: "paypal", icon: "brand-paypal", live: false },
  { id: "razorpay", icon: "brand-razorpay", live: false },
  { id: "square", icon: "brand-square", live: false },
] as const;

export const MEGA_EXT_PAYMENTS = ALL_MEGA_EXT_PAYMENTS.filter((p) =>
  isPageShown(extensionHref(p.id))
);

/** Chips, not links; `page` is the add-on page each one stands for. */
const ALL_MEGA_EXT_INTEGRATIONS = [
  { id: "quickbooks", icon: "brand-quickbooks", page: "/extensions/quickbooks-accounting" },
  { id: "shopify", icon: "brand-shopify", page: "/extensions/shopify-sync" },
  { id: "woocommerce", icon: "brand-woocommerce", page: "/extensions/woocommerce-sync" },
  { id: "couriers", icon: "truck", page: "/extensions/courier-tcs" },
  { id: "delivery-aggregator", icon: "scooter", page: "/extensions/delivery-aggregator" },
  { id: "whatsapp-ai", icon: "brand-whatsapp", page: "/extensions/whatsapp-ai" },
  { id: "fbr", icon: "brand-fbr", page: "/extensions/fbr-integration" },
] as const;

export const MEGA_EXT_INTEGRATIONS = ALL_MEGA_EXT_INTEGRATIONS.filter((m) => isPageShown(m.page));

/* ═══════════════════════════════════════════════════════════════════
   Product-mock data — chrome inside simulated app screenshots.
   Intentionally untranslated: these are fake invoices, not copy.
   ═══════════════════════════════════════════════════════════════════ */

export const MOCK_OFFLINE_ROWS = [
  { label: "Sale #A-2481 · cash", amount: "$47.00" },
  { label: "Sale #A-2482 · card", amount: "$123.00" },
  { label: "Sale #A-2483 · credit", amount: "$21.50" },
] as const;

export const MOCK_LEDGER = {
  party: "Khan Traders",
  initials: "KT",
  since: "Customer · since Mar 2024",
  creditLimit: "CR-LIMIT $2,000.00",
  balance: "$1,428.00",
  aging: "31–60 days · 7 invoices open",
  rows: [
    {
      date: "2026-05-08",
      desc: "Invoice INV-4421",
      sub: "Sale · 14 SKUs · GST",
      debit: "28,400.00",
      credit: "",
    },
    {
      date: "2026-05-04",
      desc: "Payment received",
      sub: "Cash · alloc INV-4380",
      debit: "",
      credit: "15,000.00",
    },
    {
      date: "2026-04-29",
      desc: "Sale return SR-118",
      sub: "Credit note issued",
      debit: "",
      credit: "2,200.00",
    },
    {
      date: "2026-04-22",
      desc: "Invoice INV-4380",
      sub: "Sale · 21 SKUs · GST",
      debit: "42,600.00",
      credit: "",
    },
  ],
  badges: ["DOUBLE-ENTRY", "AUDIT TRAIL", "WHATSAPP STATEMENTS", "AGING 30/60/90+"],
} as const;

export const MOCK_PHONE_ROWS = [
  { t: "Sale #A-2486", s: "12:42 · Register 1", v: "2,059", alert: false },
  { t: "Stock low · 14", s: "Reorder pending", v: "", alert: true },
  { t: "Credit · Meridian Traders", s: "$1,428.00 due", v: "", alert: false },
] as const;

export const MOCK_DRIVER_ROWS = [
  { dot: "✓", state: "done", t: "Noor General Store", s: "Delivered · 11:14" },
  { dot: "→", state: "active", t: "Khan Traders", s: "In progress" },
  { dot: "3", state: "queued", t: "City Mart", s: "Next stop" },
] as const;
