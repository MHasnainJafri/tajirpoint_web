import { getLocale, getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Stroke, Tick } from "./Stroke";
import { siteConfig } from "@/lib/config/site";
import {
  getPricing,
  hasLimits,
  pkrLabel,
  hasPkrPrices,
  planPriceLabel,
  retailPlans,
  type MarketingPlan,
} from "@/lib/api/plans";
import { PlanCards } from "./PlanCards";
import { PlanExtras } from "./PlanExtras";
import { PkPriceSwap } from "./PkrPrice";
import { getPlanLabels } from "./planLabels";
import { localizePlans } from "@/content/i18n/plans";
import { RetailHeading } from "./RetailPlans";

/**
 * The published tier table, read from the backend.
 *
 * Every number here comes from `getPricing()` — the same rows the checkout
 * bills from. Nothing hardcodes a price: a card that says $19 while the plan
 * row says something else is a false quote.
 *
 * Works with both API shapes: the relaunch shape (Light/Shop/Business with
 * `limits`, `not_included`, `price_display`) adds the comparison table and the
 * "not included" list; the older shape renders the cards alone.
 *
 * `getPricing()` returns null on any failure. That falls back to the Light
 * card below — fewer claims, none of them a paid price.
 */
export async function Pricing({
  showHeader = true,
  showCompare = false,
  retailHeading = false,
}: { showHeader?: boolean; showCompare?: boolean; retailHeading?: boolean } = {}) {
  const t = await getTranslations("landing.pricing");
  const tRetail = await getTranslations("landing.retailPlans");
  const [pricing, labels, locale] = await Promise.all([getPricing(), getPlanLabels(), getLocale()]);
  const plans = pricing ? localizePlans(retailPlans(pricing.plans), locale) : null;

  return (
    <section id="pricing" className="mt-[clamp(64px,9vw,120px)] scroll-mt-[86px]">
      {/* /pricing renders these three lines as its own <h1> hero. The plan
          cards are <h3>s, so a hidden <h2> keeps the outline h1 > h2 > h3. */}
      {!showHeader &&
        (retailHeading ? (
          <RetailHeading title={tRetail("title")} sub={tRetail("sub")} />
        ) : (
          <h2 className="sr-only">{t("eyebrow")}</h2>
        ))}
      {showHeader && (
        <div data-reveal className="text-center">
          <div className="eyebrow">{t("eyebrow")}</div>
          <h2 className="mx-auto mt-3 max-w-[18ch] text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.12] tracking-[-0.035em] text-balance">
            {t("headline")}
          </h2>
          <p className="mx-auto mt-3 max-w-[56ch] text-[14.5px] leading-[1.65] text-[var(--color-body)]">
            {t("sub")}
          </p>
        </div>
      )}

      {plans ? (
        <>
          <PlanCards plans={plans} labels={labels} signupUrl={siteConfig.signupUrl} />
          <p className="mx-auto mt-5 max-w-[70ch] text-center text-[13px] text-[var(--color-muted)]">
            <PkPriceSwap usd={t("plansNote")} pkr={hasPkrPrices(plans) ? t("plansNotePk") : null} />
          </p>
          {showCompare && <PlanExtras />}
          {showCompare && hasLimits(plans) && <CompareTable plans={plans} t={t} />}
        </>
      ) : (
        <FreePlanFallback t={t} />
      )}
    </section>
  );
}

/* ── Comparison table (relaunch API shape only) ───────────────────── */

type T = Awaited<ReturnType<typeof getTranslations>>;

function limitCell(value: number | null | undefined, t: T): string {
  return value == null ? t("compare.unlimited") : new Intl.NumberFormat("en-US").format(value);
}

function CompareTable({ plans, t }: { plans: MarketingPlan[]; t: T }) {
  const rows: Array<{ label: string; cell: (p: MarketingPlan) => ReactNode }> = [
    {
      label: t("compare.price"),
      cell: (p) => {
        const pkr = pkrLabel(p, "monthly");
        return (
          <PkPriceSwap
            usd={`${planPriceLabel(p)}${p.is_priced ? ` ${t("perMonth")}` : ""}`}
            pkr={pkr && `${pkr} ${t("perMonth")}`}
          />
        );
      },
    },
    { label: t("compare.shops"), cell: (p) => limitCell(p.limits?.shops, t) },
    // Only once the backend sends it: "Unlimited" for a missing number is a false claim.
    ...(plans.some((p) => p.limits?.registers != null)
      ? [
          {
            label: t("compare.registers"),
            cell: (p: MarketingPlan) => limitCell(p.limits?.registers, t),
          },
        ]
      : []),
    { label: t("compare.users"), cell: (p) => limitCell(p.limits?.users, t) },
    { label: t("compare.products"), cell: (p) => limitCell(p.limits?.products, t) },
    { label: t("compare.ordersPerDay"), cell: (p) => limitCell(p.limits?.orders_per_day, t) },
    { label: t("compare.warehouses"), cell: (p) => limitCell(p.limits?.warehouses, t) },
    {
      label: t("compare.extensions"),
      cell: (p) => (p.extensions_restricted ? t("compare.extRestricted") : t("compare.extAll")),
    },
  ];
  return (
    <div data-reveal className="mt-[clamp(40px,6vw,64px)]">
      <h2 className="text-center text-[clamp(22px,2.8vw,32px)] font-bold tracking-[-0.03em]">
        {t("compare.title")}
      </h2>
      {/* Scrolls inside its own box on a phone — the page never scrolls sideways. */}
      <div
        className="mt-6 overflow-x-auto rounded-[20px] border border-[var(--color-line-2)] bg-white"
        tabIndex={0}
        role="region"
        aria-label={t("compare.title")}
      >
        <table className="w-full min-w-[560px] border-collapse text-[14px]">
          <thead>
            <tr className="border-b border-[var(--color-line-2)] bg-[var(--color-surface)]">
              <th
                scope="col"
                className="px-4 py-3 text-start font-semibold text-[var(--color-muted)]"
              >
                {t("compare.feature")}
              </th>
              {plans.map((p) => (
                <th
                  key={p.id}
                  scope="col"
                  className="px-4 py-3 text-start font-bold text-[var(--color-ink)]"
                >
                  <bdi>{p.name}</bdi>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-[var(--color-line)] last:border-b-0">
                <th
                  scope="row"
                  className="px-4 py-3 text-start font-semibold text-[var(--color-ink-3)]"
                >
                  {row.label}
                </th>
                {plans.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-[var(--color-ink)]">
                    {row.cell(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Fallback: the catalogue could not be read ─────────────────────────
   Shown only when getPricing() fails. It makes no paid-price claim at all —
   only that a free plan exists, which is the one price that does not move — since
   that is the safe thing to say when we cannot read our own prices. */

function FreePlanFallback({ t }: { t: Awaited<ReturnType<typeof getTranslations>> }) {
  return (
    <div className="mt-[34px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] items-stretch gap-[14px] lg:mx-auto lg:max-w-[560px]">
      <div
        data-reveal
        className="flex flex-col gap-[18px] rounded-[24px] border border-[var(--color-line-2)] p-[clamp(22px,3vw,38px)]"
      >
        <div>
          <div className="text-[15px] font-bold">{t("custom.name")}</div>
          <div className="mt-[3px] text-[12.5px] text-[var(--color-muted)]">{t("custom.who")}</div>
        </div>

        <p className="text-[14px] leading-[1.7] text-[var(--color-body)]">{t("custom.body")}</p>

        <div className="flex flex-col gap-[9px] text-[13.5px]">
          {["chains", "migration", "integrations", "onprem"].map((id) => (
            <div key={id} className="flex items-start gap-[9px]">
              <span className="text-[var(--color-mint-2)]">
                <Tick size={17} />
              </span>
              {t(`custom.points.${id}`)}
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-[10px] pt-2">
          <Link
            href="/book-demo"
            className="flex items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-3 text-[13.5px] font-semibold text-white transition-transform duration-200 hover:-translate-y-[2px]"
          >
            <Stroke name="calendar" size={16} />
            {t("custom.ctaMeeting")}
          </Link>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="flex items-center justify-center gap-2 rounded-full border border-[var(--color-line-3)] px-5 py-3 text-[13.5px] font-semibold transition-colors duration-200 hover:bg-[var(--color-surface)]"
          >
            <Stroke name="mail" size={16} />
            {t("custom.ctaEmail")}
          </a>
          <div className="text-center text-[12px] text-[var(--color-muted-2)]">
            {siteConfig.contactEmail}
          </div>
        </div>
      </div>
    </div>
  );
}
