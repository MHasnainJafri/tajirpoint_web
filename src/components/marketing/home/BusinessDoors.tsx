import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { BUSINESSES, businessLabel, type Business } from "@/lib/marketing/businesses";
import { isPageShown } from "@/lib/config/pages";
import { Stroke } from "@/components/marketing/landing/Stroke";

/** Food businesses sit behind the restaurant door; every other trade is a shop. */
const FOOD = new Set(["restaurants", "cafes-bakeries", "cloud-kitchens"]);

/**
 * Three doors instead of a list of trades (owner review, 5 Dec 2026).
 * Restaurants are the main system, so their door is the big black one; shops
 * keep every trade page one click away; white label is the third door, left
 * out by builds that do not sell it (pages.ts).
 */
export function BusinessDoors() {
  const t = useTranslations("home.doors");
  const locale = useLocale();
  const food = BUSINESSES.filter((b) => FOOD.has(b.slug));
  const shops = BUSINESSES.filter((b) => !FOOD.has(b.slug));
  const whiteLabel = isPageShown("/white-label");
  const restaurantHref = food[0] ? `/business/${food[0].slug}` : "/business";

  return (
    <section aria-labelledby="doors-title" className="mt-[clamp(56px,8vw,100px)]">
      <div className="text-center">
        <div className="eyebrow">{t("eyebrow")}</div>
        <h2
          id="doors-title"
          className="mx-auto mt-3 max-w-[22ch] text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.12] tracking-[-0.035em] text-balance rtl:leading-[1.4] rtl:tracking-normal"
        >
          {t("headline")}
        </h2>
      </div>

      <div
        className={`mt-8 grid gap-[14px] ${whiteLabel ? "lg:grid-cols-[1.25fr_1fr_0.85fr]" : "lg:grid-cols-[1.2fr_1fr]"}`}
      >
        {/* Restaurants: the main door */}
        <div className="on-dark flex flex-col rounded-[24px] bg-[#0A0A0A] p-[clamp(20px,3vw,32px)] text-white">
          <span className="self-start rounded-full bg-[var(--color-mint)] px-3 py-1 text-[11.5px] font-bold text-[#0A0A0A]">
            {t("restaurants.badge")}
          </span>
          <h3 className="mt-4 text-[24px] font-extrabold tracking-[-0.03em] rtl:tracking-normal">
            {t("restaurants.title")}
          </h3>
          <p className="mt-2 text-[15px] leading-[1.6] text-[#B5B9C2]">{t("restaurants.body")}</p>
          <TradeLinks items={food} locale={locale} dark />
          <DoorLink href={restaurantHref} label={t("restaurants.cta")} dark />
        </div>

        {/* Shops and retail */}
        <div className="flex flex-col rounded-[24px] bg-[var(--color-surface)] p-[clamp(20px,3vw,32px)]">
          <h3 className="text-[24px] font-extrabold tracking-[-0.03em] rtl:tracking-normal">
            {t("shops.title")}
          </h3>
          <p className="mt-2 text-[15px] leading-[1.6] text-[var(--color-body)]">
            {t("shops.body")}
          </p>
          <TradeLinks items={shops} locale={locale} />
          <DoorLink href="/business" label={t("shops.cta")} />
        </div>

        {whiteLabel && (
          <div className="flex flex-col rounded-[24px] border border-[var(--color-line-2)] p-[clamp(20px,3vw,32px)]">
            <h3 className="text-[24px] font-extrabold tracking-[-0.03em] rtl:tracking-normal">
              {t("whiteLabel.title")}
            </h3>
            <p className="mt-2 text-[15px] leading-[1.6] text-[var(--color-body)]">
              {t("whiteLabel.body")}
            </p>
            <DoorLink href="/white-label" label={t("whiteLabel.cta")} />
          </div>
        )}
      </div>
    </section>
  );
}

function TradeLinks({
  items,
  locale,
  dark = false,
}: {
  items: readonly Business[];
  locale: string;
  dark?: boolean;
}) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((b) => (
        <li key={b.slug}>
          <Link
            href={`/business/${b.slug}`}
            className={`inline-block rounded-full px-3 py-[6px] text-[12.5px] font-semibold transition-colors duration-200 ${
              dark
                ? "bg-white/[0.1] text-white hover:bg-white/[0.18]"
                : "bg-white text-[var(--color-ink)] hover:bg-[var(--color-line)]"
            }`}
          >
            {businessLabel(b, locale).name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function DoorLink({ href, label, dark = false }: { href: string; label: string; dark?: boolean }) {
  return (
    <Link
      href={href}
      className={`mt-auto inline-flex items-center gap-2 self-start pt-6 text-[14.5px] font-bold underline-offset-4 hover:underline ${
        dark ? "text-[var(--color-mint)]" : "text-[var(--color-ink)]"
      }`}
    >
      {label}
      <Stroke name="arrowRight" size={15} width={2.2} />
    </Link>
  );
}
