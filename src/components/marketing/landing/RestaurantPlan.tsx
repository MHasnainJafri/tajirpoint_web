import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PlanCards } from "./PlanCards";
import { getPlanLabels } from "./planLabels";
import { PkPriceSwap } from "./PkrPrice";
import { Stroke } from "./Stroke";
import { localizePlans } from "@/content/i18n/plans";
import { getPlans, restaurantPlans } from "@/lib/api/plans";
import { isPageShown } from "@/lib/config/pages";
import { siteConfig, whatsappLink } from "@/lib/config/site";
import { BRAND_NAME } from "@/lib/config/brand";
import { RESTAURANT_PRICING_PKR as FULL, formatRs } from "@/lib/marketing/restaurant-pricing";
import type { IconName } from "@/lib/design/landing";

const EXTRAS: ReadonlyArray<{ id: "app" | "whiteLabel" | "custom"; icon: IconName }> = [
  { id: "app", icon: "mobile" },
  { id: "whiteLabel", icon: "layers" },
  { id: "custom", icon: "plug" },
];

/**
 * The restaurant plans (Basic, Standard, Pro) from the backend, "Contact us"
 * for five or more branches, and what we quote for.
 *
 * `prices`:
 * - "pkr": always show the rupee prices (Pakistani pages).
 * - "auto": rupee prices for visitors in Pakistan, the country's own price or
 *   "price on request" for everyone else (global pages).
 *
 * No price is typed here: without the plans from the backend the cards are
 * left out and the section says "price on request".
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
  const current = locale ?? (await getLocale());
  const [t, labels, published] = await Promise.all([
    getTranslations({ locale: current, namespace: "landing.restaurantPlan" }),
    getPlanLabels(),
    getPlans(),
  ]);
  const plans = localizePlans(restaurantPlans(published), current);
  const quoteHref = isPageShown("/white-label") ? "/white-label#enquiry" : "/book-demo";
  const wa = whatsappLink(`Hi, I'd like ${BRAND_NAME} for my restaurant.`);
  const pk = prices === "pkr";

  const fullService = (
    <li className="flex flex-col gap-1 rounded-[18px] border border-[var(--color-line-2)] bg-white p-5">
      <div className="text-[15px] font-bold">{t("full")}</div>
      <div className="text-[20px] font-extrabold tracking-[-0.02em]">
        <bdi dir="ltr">{formatRs(FULL.first6Months)}</bdi>
      </div>
      <p className="text-[13.5px] leading-[1.55] text-[var(--color-body)]">
        {t("fullNote", { renew: formatRs(FULL.every6Months), monthly: formatRs(FULL.monthly) })}
      </p>
    </li>
  );

  return (
    <section
      id="restaurants"
      aria-labelledby="restaurant-plan-title"
      className={`scroll-mt-[86px] ${className}`}
    >
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-mint-soft)] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--color-mint-2)]">
          <Stroke name="utensils" size={15} />
          {t("eyebrow")}
        </div>
        <h2
          id="restaurant-plan-title"
          className="mx-auto mt-3 max-w-[26ch] text-[clamp(24px,3vw,36px)] font-bold leading-[1.15] tracking-[-0.03em] text-balance"
        >
          {t("title")}
        </h2>
        <p className="mx-auto mt-3 max-w-[60ch] text-[15px] leading-[1.65] text-[var(--color-body)]">
          {t("sub")}
        </p>
      </div>

      {plans.length > 0 ? (
        <>
          <PlanCards plans={plans} labels={labels} signupUrl={siteConfig.signupUrl} pk={pk} />
          <p className="mx-auto mt-5 max-w-[70ch] text-center text-[13px] leading-[1.6] text-[var(--color-muted)]">
            {t("billsNote")} <PkPriceSwap force={pk} usd={null} pkr={t("pkNote")} />
          </p>
        </>
      ) : (
        <div className="mx-auto mt-7 max-w-[560px] rounded-[22px] border border-[var(--color-line-2)] bg-white p-6 text-center">
          <div className="text-[22px] font-extrabold tracking-[-0.02em]">{t("onRequest")}</div>
          <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-body)]">
            {t("onRequestNote")}
          </p>
        </div>
      )}

      <ul className="mt-5 grid gap-3 lg:grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
        <li className="flex flex-col items-start gap-1 rounded-[18px] border border-[var(--color-line-2)] bg-white p-5">
          <div className="text-[15px] font-bold">{t("large")}</div>
          <p className="text-[13.5px] leading-[1.55] text-[var(--color-body)]">{t("largeNote")}</p>
          <Link
            href="/book-demo"
            data-track="restaurant_large_contact"
            className="mt-2 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0A0A0A] px-5 text-[14px] font-semibold text-white"
          >
            {labels.contactUs}
          </Link>
        </li>
        <PkPriceSwap force={pk} usd={null} pkr={fullService} />
      </ul>

      <div className="on-dark mt-5 rounded-[24px] bg-[#0A0A0A] p-[clamp(20px,3vw,32px)] text-white">
        <div className="flex flex-wrap items-center justify-between gap-3">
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
        <div className="mt-6 flex flex-col gap-[10px] sm:flex-row">
          <Link
            href="/book-demo"
            data-track="restaurant_plan_demo"
            className="flex items-center justify-center gap-2 rounded-full bg-[var(--color-mint)] px-6 py-3 text-[14px] font-semibold text-[#0A0A0A]"
          >
            <Stroke name="calendar" size={16} />
            {t("ctaDemo")}
          </Link>
          <a
            href={wa}
            target="_blank"
            rel="noopener"
            data-track="whatsapp_click"
            className="flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-[14px] font-semibold transition-colors duration-200 hover:bg-white/10"
          >
            <Stroke name="whatsapp" size={16} />
            {t("ctaWhatsapp")}
          </a>
        </div>
      </div>
    </section>
  );
}
