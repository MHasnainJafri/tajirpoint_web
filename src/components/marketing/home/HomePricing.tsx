import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PlanCards } from "@/components/marketing/landing/PlanCards";
import { getPlanLabels } from "@/components/marketing/landing/planLabels";
import { getPricing, retailPlans } from "@/lib/api/plans";
import { localizePlans } from "@/content/i18n/plans";
import { isPageShown } from "@/lib/config/pages";
import { siteConfig } from "@/lib/config/site";
import { RetailHeading } from "@/components/marketing/landing/RetailPlans";
import { Stroke } from "@/components/marketing/landing/Stroke";

/**
 * Short pricing on the homepage: the compact plan cards from the plans API
 * (no price is typed here), one line for white label / many branches, and a
 * link to the full table on /pricing.
 */
export async function HomePricing() {
  const [t, tRetail, tRest, labels, locale, pricing] = await Promise.all([
    getTranslations("home.pricing"),
    getTranslations("landing.retailPlans"),
    getTranslations("landing.restaurantPlan"),
    getPlanLabels(),
    getLocale(),
    getPricing(),
  ]);
  const plans = pricing ? localizePlans(retailPlans(pricing.plans), locale) : null;
  const talkHref = isPageShown("/white-label") ? "/white-label#enquiry" : "/book-demo";

  return (
    <section
      id="pricing"
      aria-labelledby="home-pricing-title"
      className="mt-[clamp(56px,8vw,100px)] scroll-mt-[86px]"
    >
      <div className="text-center">
        <div className="eyebrow">{t("eyebrow")}</div>
        <h2
          id="home-pricing-title"
          className="mx-auto mt-3 max-w-[22ch] text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.12] tracking-[-0.035em] text-balance rtl:leading-[1.4] rtl:tracking-normal"
        >
          {t("headline")}
        </h2>
        <p className="mx-auto mt-3 max-w-[56ch] text-[15px] leading-[1.65] text-[var(--color-body)]">
          {t("sub")}
        </p>
      </div>

      {plans && (
        <div className="mt-10">
          <RetailHeading title={tRetail("title")} sub={tRetail("sub")} />
          <PlanCards plans={plans} labels={labels} signupUrl={siteConfig.signupUrl} compact />
        </div>
      )}

      <Link
        href="/pricing#restaurants"
        data-track="home_restaurant_plan"
        className="on-dark mt-5 flex flex-col gap-4 rounded-[24px] bg-[#0A0A0A] p-[clamp(20px,3vw,32px)] text-white transition-transform duration-200 hover:-translate-y-[2px] sm:flex-row sm:items-center"
      >
        <span className="flex h-12 w-12 flex-none items-center justify-center rounded-[14px] bg-white/10 text-[var(--color-mint)]">
          <Stroke name="utensils" size={24} />
        </span>
        <span className="flex-1">
          <span className="block text-[18px] font-bold">{tRest("title")}</span>
          <span className="mt-1 block text-[14px] leading-[1.55] text-white/75">
            {tRest("sub")}
          </span>
        </span>
        <span className="whitespace-nowrap rounded-full bg-[var(--color-mint)] px-5 py-3 text-center text-[14px] font-semibold text-[#0A0A0A]">
          {tRest("seePricing")}
        </span>
      </Link>

      <div className="mt-6 flex flex-col items-center gap-2 text-center text-[14.5px]">
        <p className="text-[var(--color-body)]">
          {t("more")}{" "}
          <Link href={talkHref} className="font-bold underline underline-offset-2">
            {t("moreLink")}
          </Link>
        </p>
        <Link
          href="/pricing"
          className="inline-block py-2 font-semibold text-[var(--color-mint-2)] underline underline-offset-2"
        >
          {t("all")}{" "}
          <span aria-hidden="true" className="inline-block rtl:-scale-x-100">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
