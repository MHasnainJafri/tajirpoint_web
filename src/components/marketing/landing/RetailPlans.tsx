import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PlanCards } from "./PlanCards";
import { getPlanLabels } from "./planLabels";
import { getPricing, retailPlans } from "@/lib/api/plans";
import { localizePlans } from "@/content/i18n/plans";
import { siteConfig } from "@/lib/config/site";

/**
 * "Shops and retail": the compact plan cards from the plans API under a
 * heading that says who they are for, next to the restaurant plan. Renders
 * nothing when the catalogue cannot be read (no price is typed here).
 */
export async function RetailPlans({
  locale,
  pk = false,
  className = "mt-[clamp(56px,8vw,96px)]",
}: {
  locale?: string;
  /** Pakistani pages: rupee prices for everyone. */
  pk?: boolean;
  className?: string;
}) {
  const current = await getLocale();
  const [t, labels, pricing] = await Promise.all([
    getTranslations({ locale: locale ?? current, namespace: "landing.retailPlans" }),
    getPlanLabels(),
    getPricing(),
  ]);
  const plans = pricing ? localizePlans(retailPlans(pricing.plans), locale ?? current) : null;
  if (!plans) return null;

  return (
    <section
      id="retail"
      aria-labelledby="retail-plans-title"
      className={`scroll-mt-[86px] ${className}`}
    >
      <RetailHeading title={t("title")} sub={t("sub")} id="retail-plans-title" />
      <PlanCards plans={plans} labels={labels} signupUrl={siteConfig.signupUrl} compact pk={pk} />
      <p className="mt-5 text-center text-[14px]">
        <Link
          href="/pricing"
          className="font-semibold text-[var(--color-mint-2)] underline underline-offset-2"
        >
          {t("all")}
        </Link>
      </p>
    </section>
  );
}

/** The "Shops and retail" heading, shared with /pricing. */
export function RetailHeading({ title, sub, id }: { title: string; sub: string; id?: string }) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-mint-soft)] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--color-mint-2)]">
        {title}
      </div>
      <h2
        id={id}
        className="mx-auto mt-3 max-w-[30ch] text-[clamp(20px,2.4vw,28px)] font-bold leading-[1.2] tracking-[-0.02em] text-balance"
      >
        {sub}
      </h2>
    </div>
  );
}
