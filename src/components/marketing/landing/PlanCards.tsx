import { Link } from "@/i18n/navigation";
import { Stroke, Tick } from "./Stroke";
import { PlanBilling } from "./PlanBilling";
import { PkPriceSwap, RegionPrice } from "./PkrPrice";
import {
  annualAmount,
  annualMonthsSaved,
  formatMoney,
  isContactSalesPlan,
  isFreePlan,
  planPriceLabel,
  pkrLabel,
  regionalLabels,
  type MarketingPlan,
} from "@/lib/api/plans";

export interface PlanCardLabels {
  perMonth: string;
  perYear: string;
  monthly: string;
  annual: string;
  /** Contains `{n}`. */
  save: string;
  recommended: string;
  notIncluded: string;
  billingLabel: string;
  /** Shown after "Free" when the API sends no `price_display` (older backend). */
  freePeriod: string;
  /** Abroad, for a plan no card can buy yet, where we have set no price. */
  onRequest: string;
  contactUs: string;
}

/**
 * The plan cards, straight from the plans API. Server HTML: every card renders
 * its monthly price and, when the plan is sold yearly, its yearly price too.
 * The small client island PlanBilling flips between them, so the cards never
 * hydrate and the page ships no plan parsing to the browser.
 */
export function PlanCards({
  plans,
  labels,
  signupUrl,
  compact = false,
  pk = false,
}: {
  plans: MarketingPlan[];
  labels: PlanCardLabels;
  signupUrl: string;
  /** Business pages show a shorter teaser: three bullets, no "not included". */
  compact?: boolean;
  /** Pakistani pages: rupee prices for everyone (else only for visitors in Pakistan). */
  pk?: boolean;
}) {
  const showToggle = !compact && plans.some((p) => annualAmount(p) !== null);

  return (
    <PlanBilling
      showToggle={showToggle}
      billingLabel={labels.billingLabel}
      monthlyLabel={labels.monthly}
      annualLabel={labels.annual}
      location={compact ? "plan_teaser" : "pricing"}
    >
      <div
        className={`mt-[28px] grid items-stretch gap-[14px] ${
          compact
            ? "grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))]"
            : "grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))]"
        }`}
      >
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            labels={labels}
            signupUrl={signupUrl}
            compact={compact}
            pk={pk}
          />
        ))}
      </div>
    </PlanBilling>
  );
}

/** Shown while the wrapper's billing is monthly (the default, and without JS). */
const MONTHLY_ONLY = "group-data-[billing=annual]/billing:hidden";
/** Shown only once the visitor switches to yearly. */
const ANNUAL_ONLY = "hidden group-data-[billing=annual]/billing:contents";

function PlanCard({
  plan,
  labels,
  signupUrl,
  compact,
  pk,
}: {
  plan: MarketingPlan;
  labels: PlanCardLabels;
  signupUrl: string;
  compact: boolean;
  pk: boolean;
}) {
  const dark = plan.highlighted;
  const free = isFreePlan(plan);
  const contactSales = isContactSalesPlan(plan);
  const yearlyAmount = annualAmount(plan);
  const saved = yearlyAmount !== null ? annualMonthsSaved(plan) : 0;
  // Sold by rupee invoice only: abroad we show the country's price and talk.
  const quoted = regionalLabels(plan);

  const price = planPriceLabel(plan);
  // Older backends send "Free" with no period; the free plan is time-limited
  // (the free month since 5 Dec 2026), so say so rather than imply it never ends.
  const period = plan.is_priced
    ? labels.perMonth
    : free && !plan.price_display
      ? labels.freePeriod
      : null;
  const bullets = compact ? plan.bullets.slice(0, 3) : plan.bullets;
  // Admin-edited names may not be Latin; the tier is the stable fallback.
  const planSlug =
    plan.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "") || plan.tier;
  // Read by PlanBilling's click listener for the select_plan event.
  const trackData = {
    "data-track": `plan_${planSlug}`,
    "data-plan": planSlug,
    "data-annual": yearlyAmount !== null ? "1" : "0",
    "data-contact-sales": contactSales ? "1" : "0",
  };
  const periodCls = `text-[14px] font-semibold ${dark ? "text-[var(--color-mint)]" : "text-[var(--color-muted)]"}`;
  const pkrMonthly = pkrLabel(plan, "monthly");
  const pkrAnnual = pkrLabel(plan, "annual");
  const priceCls = (text: string) =>
    `font-extrabold leading-none tracking-[-0.04em] ${
      free && !plan.is_priced && text.length > 8
        ? "text-[clamp(24px,2.6vw,30px)]"
        : "text-[clamp(30px,3.4vw,42px)]"
    }`;

  const signup = (
    <a
      href={signupUrl}
      {...trackData}
      className={
        dark
          ? "relative inline-flex items-center justify-center gap-[10px] self-start rounded-full bg-[var(--color-mint)] py-3 ps-6 pe-3 text-[14px] font-bold text-[#0A0A0A] transition-transform duration-200 hover:-translate-y-[2px]"
          : "relative inline-flex items-center justify-center gap-[10px] self-start rounded-full bg-[#0A0A0A] py-3 ps-6 pe-3 text-[14px] font-bold text-white transition-transform duration-200 hover:-translate-y-[2px]"
      }
    >
      <bdi>{plan.cta}</bdi>
      <span
        className={`grid h-[26px] w-[26px] place-items-center rounded-full ${
          dark ? "bg-[#0A0A0A] text-[var(--color-mint)]" : "bg-white text-[#0A0A0A]"
        }`}
      >
        <Stroke name="arrowRight" size={14} width={2.2} />
      </span>
    </a>
  );
  const talk = (text: string) => (
    <Link
      href="/book-demo"
      {...trackData}
      data-contact-sales="1"
      className={`relative inline-flex items-center justify-center gap-2 self-start rounded-full border px-5 py-3 text-[13.5px] font-semibold transition-colors duration-200 ${
        dark
          ? "border-white/30 hover:bg-white/10"
          : "border-[var(--color-line-3)] hover:bg-[var(--color-surface)]"
      }`}
    >
      <Stroke name="calendar" size={16} />
      <bdi>{text}</bdi>
    </Link>
  );

  return (
    <div
      className={
        dark
          ? "on-dark relative flex flex-col gap-[16px] overflow-hidden rounded-[24px] bg-[#0A0A0A] p-[clamp(20px,2.4vw,30px)] text-white"
          : "relative flex flex-col gap-[16px] rounded-[24px] border border-[var(--color-line-2)] bg-white p-[clamp(20px,2.4vw,30px)]"
      }
    >
      {dark && (
        <div className="pointer-events-none absolute -right-[90px] -top-[90px] h-[300px] w-[300px] rounded-full border border-[rgba(0,210,122,.2)]" />
      )}

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[16px] font-bold tracking-[-0.01em]">
            <bdi>{plan.name}</bdi>
          </h3>
          <p className="mt-[3px] text-[12.5px] leading-[1.5] text-[var(--color-muted)]">
            <bdi>{plan.tagline}</bdi>
          </p>
        </div>
        {dark && (
          <span className="whitespace-nowrap rounded-full bg-[var(--color-mint)] px-[10px] py-[4px] text-[11px] font-bold text-[#0A0A0A]">
            {labels.recommended}
          </span>
        )}
      </div>

      <div className="relative flex flex-wrap items-baseline gap-x-2 gap-y-1">
        {/* Monthly (default). Plans not sold yearly keep this in both modes.
            In Pakistan the rupee price replaces the dollar one (PkPriceSwap,
            a small client island; the cards stay server HTML). */}
        <span className={yearlyAmount !== null ? `contents ${MONTHLY_ONLY}` : "contents"}>
          <PkPriceSwap
            force={pk}
            usd={
              quoted ? (
                <RegionPrice
                  prices={quoted}
                  period={labels.perMonth}
                  fallback={labels.onRequest}
                  className={priceCls("")}
                  periodClassName={periodCls}
                />
              ) : (
                <>
                  <span className={priceCls(price)}>
                    <bdi>{price}</bdi>
                  </span>
                  {period && <span className={periodCls}>{period}</span>}
                </>
              )
            }
            pkr={
              pkrMonthly && (
                <>
                  <span className={priceCls("")}>
                    <bdi dir="ltr" className="whitespace-nowrap">
                      {pkrMonthly}
                    </bdi>
                  </span>
                  <span className={periodCls}>{labels.perMonth}</span>
                </>
              )
            }
          />
        </span>
        {/* Yearly: the API's own annual price, never a computed discount. */}
        {yearlyAmount !== null && (
          <span className={ANNUAL_ONLY}>
            <PkPriceSwap
              force={pk}
              usd={
                quoted ? (
                  // Quoted plans have a monthly price abroad, no yearly one.
                  <RegionPrice
                    prices={quoted}
                    period={labels.perMonth}
                    fallback={labels.onRequest}
                    className={priceCls("")}
                    periodClassName={periodCls}
                  />
                ) : (
                  <>
                    <span className={priceCls("")}>
                      {formatMoney(yearlyAmount, plan.currency_code)}
                    </span>
                    <span className={periodCls}>{labels.perYear}</span>
                  </>
                )
              }
              pkr={
                pkrAnnual && (
                  <>
                    <span className={priceCls("")}>
                      <bdi dir="ltr" className="whitespace-nowrap">
                        {pkrAnnual}
                      </bdi>
                    </span>
                    <span className={periodCls}>{labels.perYear}</span>
                  </>
                )
              }
            />
            {saved > 0 && (
              <span className="rounded-full bg-[var(--color-mint-soft)] px-2 py-[3px] text-[11px] font-bold text-[var(--color-mint-2)]">
                {labels.save.replace("{n}", String(saved))}
              </span>
            )}
          </span>
        )}
      </div>

      {quoted ? (
        <PkPriceSwap force={pk} pkr={signup} usd={talk(labels.contactUs)} />
      ) : contactSales ? (
        talk(plan.cta)
      ) : (
        signup
      )}

      <ul className="relative flex flex-col gap-[9px] pt-1 text-[13.5px]">
        {bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-[9px]">
            <span className={dark ? "text-[var(--color-mint)]" : "text-[var(--color-mint-2)]"}>
              <Tick size={17} />
            </span>
            <bdi>{bullet}</bdi>
          </li>
        ))}
      </ul>

      {!compact && free && plan.not_included && plan.not_included.length > 0 && (
        <div className="relative border-t border-[var(--color-line)] pt-3">
          <div className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[var(--color-muted-2)]">
            {labels.notIncluded}
          </div>
          <ul className="mt-2 flex flex-col gap-[6px] text-[12.5px] text-[var(--color-muted)]">
            {plan.not_included.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true">–</span>
                <bdi>{item}</bdi>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
