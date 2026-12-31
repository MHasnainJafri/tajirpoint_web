import { getTranslations } from "next-intl/server";
import { extraAmount, getPlanExtras } from "@/lib/api/plan-extras";
import { formatMoney, formatPkr } from "@/lib/api/plans";
import { PkPriceSwap } from "./PkrPrice";

/** "Add to your plan": every extra and its monthly price, from the backend. */
export async function PlanExtras() {
  const [t, extras] = await Promise.all([getTranslations("landing.planExtras"), getPlanExtras()]);
  if (!extras) return null;

  return (
    <section id="extras" aria-labelledby="plan-extras-title" className="mt-[clamp(40px,6vw,64px)]">
      <h2
        id="plan-extras-title"
        className="text-center text-[clamp(22px,2.8vw,32px)] font-bold tracking-[-0.03em]"
      >
        {t("title")}
      </h2>
      <p className="mx-auto mt-3 max-w-[56ch] text-center text-[14.5px] leading-[1.65] text-[var(--color-body)]">
        {t("sub")}
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {extras.map((e) => {
          const usd = extraAmount(e, "USD");
          const pkr = extraAmount(e, "PKR");
          const details = [
            t.has(`units.${e.unit}`) ? `${t("each")} ${t(`units.${e.unit}`)}` : "",
            e.min_quantity > 1 ? t("min", { n: e.min_quantity }) : "",
            e.max_charged_per_shop ? t("cap", { n: e.max_charged_per_shop }) : "",
            // The field team: one price covers 5 people, twice the price 15.
            ...e.covers.map((people, i) =>
              pkr ? t("covers", { price: formatPkr(pkr * (i + 1)), people }) : ""
            ),
          ].filter(Boolean);
          return (
            <li
              key={e.code}
              className="rounded-[18px] border border-[var(--color-line-2)] bg-white p-5"
            >
              <div className="text-[15px] font-bold">
                {t.has(`items.${e.code}`) ? t(`items.${e.code}`) : <bdi>{e.name}</bdi>}
              </div>
              <div className="mt-1 text-[14px] text-[var(--color-ink-3)]">
                <PkPriceSwap
                  usd={price(usd && formatMoney(usd, "USD"))}
                  pkr={price(pkr && formatPkr(pkr))}
                />
              </div>
              {details.length > 0 && (
                <div className="mt-1 text-[12.5px] text-[var(--color-muted)]">
                  {details.join(". ")}
                </div>
              )}
              {e.included_in.length > 0 && (
                <div className="mt-2 text-[12.5px] font-semibold text-[var(--color-mint-2)]">
                  {t("included", { plans: e.included_in.join(", ") })}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mx-auto mt-5 max-w-[70ch] text-center text-[13px] text-[var(--color-muted)]">
        {t("note")}
      </p>
    </section>
  );

  function price(amount: string | number | null) {
    if (!amount) return null;
    return (
      <>
        <bdi dir="ltr" className="text-[20px] font-extrabold tracking-[-0.02em]">
          {amount}
        </bdi>{" "}
        {t("perMonth")}
      </>
    );
  }
}
