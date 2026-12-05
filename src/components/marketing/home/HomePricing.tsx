import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PlanCards } from "@/components/marketing/landing/PlanCards";
import { getPlanLabels } from "@/components/marketing/landing/planLabels";
import { getPricing } from "@/lib/api/plans";
import { localizePlans } from "@/content/i18n/plans";
import { isPageShown } from "@/lib/config/pages";
import { siteConfig } from "@/lib/config/site";

/**
 * Short pricing on the homepage: the compact plan cards from the plans API
 * (no price is typed here), one line for white label / many branches, and a
 * link to the full table on /pricing.
 */
export async function HomePricing() {
  const [t, labels, locale, pricing] = await Promise.all([
    getTranslations("home.pricing"),
    getPlanLabels(),
    getLocale(),
    getPricing(),
  ]);
  const plans = pricing ? localizePlans(pricing.plans, locale) : null;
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
        <PlanCards plans={plans} labels={labels} signupUrl={siteConfig.signupUrl} compact />
      )}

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
