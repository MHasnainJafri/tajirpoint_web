import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Stroke, Tick } from "./Stroke";
import { RestaurantPriceGate } from "./RestaurantPriceGate";
import { isPageShown } from "@/lib/config/pages";
import { whatsappLink } from "@/lib/config/site";
import { BRAND_NAME } from "@/lib/config/brand";
import { RESTAURANT_PRICING_PKR as P, formatRs } from "@/lib/marketing/restaurant-pricing";
import type { IconName } from "@/lib/design/landing";

const INCLUDES = [
  "till",
  "kitchen",
  "website",
  "orderDesk",
  "tables",
  "riders",
  "dashboard",
  "offline",
  "setup",
  "support",
] as const;

const EXTRAS: ReadonlyArray<{ id: "app" | "whiteLabel" | "custom"; icon: IconName }> = [
  { id: "app", icon: "mobile" },
  { id: "whiteLabel", icon: "layers" },
  { id: "custom", icon: "plug" },
];

/**
 * The restaurant plan: what it includes, its price and what we quote for.
 *
 * `prices`:
 * - "pkr": always show the rupee prices (Pakistani pages).
 * - "auto": rupee prices for visitors in Pakistan, "price on request" for
 *   everyone else (global pages; the plan is priced in Pakistan only).
 *
 * `locale` forces the copy's language: Pakistani location and industry pages
 * are English whatever the URL locale.
 */
export async function RestaurantPlan({
  prices,
  locale,
  className = "mt-[clamp(56px,8vw,96px)]",
}: {
  prices: "pkr" | "auto";
  locale?: string;
  className?: string;
}) {
  const t = await getTranslations({
    locale: locale ?? (await getLocale()),
    namespace: "landing.restaurantPlan",
  });
  const quoteHref = isPageShown("/white-label") ? "/white-label#enquiry" : "/book-demo";
  const wa = whatsappLink(`Hi, I'd like the ${BRAND_NAME} restaurant plan for my restaurant.`);

  const rows: Array<[string, number, string]> = [
    [t("first"), P.first6Months, t("firstNote")],
    [t("renew"), P.every6Months, t("renewNote")],
    [t("monthly"), P.monthly, t("monthlyNote")],
  ];

  const pkr = (
    <div className="flex flex-col gap-3">
      {rows.map(([label, amount, note], i) => (
        <div
          key={label}
          className={
            i === 0
              ? "rounded-[18px] bg-[var(--color-mint)] p-5 text-[#0A0A0A]"
              : "rounded-[18px] border border-white/20 p-5"
          }
        >
          <div
            className={`text-[12px] font-bold uppercase tracking-[0.06em] ${i === 0 ? "" : "text-[var(--color-mint)]"}`}
          >
            {label}
          </div>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-[clamp(30px,3.4vw,40px)] font-extrabold leading-none tracking-[-0.03em]">
              {formatRs(amount)}
            </span>
            {i === 2 && <span className="text-[14px] font-semibold">{t("perMonth")}</span>}
          </div>
          <p className={`mt-2 text-[13.5px] leading-[1.5] ${i === 0 ? "" : "text-white/75"}`}>
            {note}
          </p>
        </div>
      ))}
      <p className="text-[12.5px] leading-[1.5] text-white/65">{t("pkNote")}</p>
    </div>
  );

  const onRequest = (
    <div className="rounded-[18px] border border-white/20 p-6">
      <div className="text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--color-mint)]">
        {t("first")}
      </div>
      <div className="mt-2 text-[clamp(28px,3vw,36px)] font-extrabold leading-tight tracking-[-0.03em]">
        {t("onRequest")}
      </div>
      <p className="mt-2 text-[14px] leading-[1.6] text-white/75">{t("onRequestNote")}</p>
    </div>
  );

  return (
    <section
      id="restaurants"
      aria-labelledby="restaurant-plan-title"
      className={`scroll-mt-[86px] ${className}`}
    >
      <div className="on-dark relative overflow-hidden rounded-[28px] bg-[#0A0A0A] p-[clamp(20px,4vw,48px)] text-white">
        <div className="pointer-events-none absolute -right-[120px] -top-[120px] h-[360px] w-[360px] rounded-full border border-[rgba(0,210,122,.2)]" />
        <div className="relative grid gap-[clamp(24px,4vw,48px)] lg:grid-cols-[1.15fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--color-mint)]">
              <Stroke name="utensils" size={15} />
              {t("eyebrow")}
            </div>
            <h2
              id="restaurant-plan-title"
              className="mt-4 max-w-[20ch] text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.12] tracking-[-0.03em] text-balance"
            >
              {t("title")}
            </h2>
            <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-white/80">{t("sub")}</p>

            <h3 className="mt-7 text-[13px] font-bold uppercase tracking-[0.06em] text-white/60">
              {t("includesTitle")}
            </h3>
            <ul className="mt-3 grid gap-x-6 gap-y-[10px] text-[14.5px] sm:grid-cols-2">
              {INCLUDES.map((id) => (
                <li key={id} className="flex items-start gap-[9px]">
                  <span className="mt-[1px] text-[var(--color-mint)]">
                    <Tick size={17} />
                  </span>
                  {t(`includes.${id}`)}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            {prices === "pkr" ? pkr : <RestaurantPriceGate pk={pkr} other={onRequest} />}
            <div className="flex flex-col gap-[10px] sm:flex-row">
              <Link
                href="/book-demo"
                data-track="restaurant_plan_demo"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--color-mint)] px-5 py-3 text-[14px] font-semibold text-[#0A0A0A] transition-transform duration-200 hover:-translate-y-[2px]"
              >
                <Stroke name="calendar" size={16} />
                {t("ctaDemo")}
              </Link>
              <a
                href={wa}
                target="_blank"
                rel="noopener"
                data-track="whatsapp_click"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-[14px] font-semibold transition-colors duration-200 hover:bg-white/10"
              >
                <Stroke name="whatsapp" size={16} />
                {t("ctaWhatsapp")}
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-[clamp(24px,4vw,40px)] border-t border-white/15 pt-[clamp(20px,3vw,32px)]">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-[18px] font-bold text-[var(--color-mint)]">{t("extrasTitle")}</h3>
            <Link
              href={quoteHref}
              data-track="restaurant_plan_quote"
              className="text-[14px] font-semibold underline underline-offset-2"
            >
              {t("ctaQuote")}{" "}
              <span aria-hidden="true" className="inline-block rtl:-scale-x-100">
                →
              </span>
            </Link>
          </div>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {EXTRAS.map(({ id, icon }) => (
              <li key={id} className="flex gap-3">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-[12px] bg-white/10 text-[var(--color-mint)]">
                  <Stroke name={icon} size={20} />
                </span>
                <div>
                  <div className="text-[15px] font-bold">{t(`extras.${id}.title`)}</div>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-white/75">
                    {t(`extras.${id}.text`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
