import { useTranslations } from "next-intl";
import { ShoppingBag, WifiOff, Wallet, type LucideIcon } from "lucide-react";

/**
 * Three outcomes instead of twelve modules and five signature features
 * (owner review, 5 Dec 2026). The full feature list lives on /features and
 * on each business page. Online orders use the bag icon, never a globe.
 */
const ITEMS: { id: "orders" | "offline" | "money"; icon: LucideIcon }[] = [
  { id: "orders", icon: ShoppingBag },
  { id: "offline", icon: WifiOff },
  { id: "money", icon: Wallet },
];

export function Outcomes() {
  const t = useTranslations("home.outcomes");
  return (
    <section aria-labelledby="outcomes-title" className="mt-[clamp(56px,8vw,100px)]">
      <div className="text-center">
        <div className="eyebrow">{t("eyebrow")}</div>
        <h2
          id="outcomes-title"
          className="mx-auto mt-3 max-w-[22ch] text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.12] tracking-[-0.035em] text-balance rtl:leading-[1.4] rtl:tracking-normal"
        >
          {t("headline")}
        </h2>
      </div>
      <ul className="mt-8 grid gap-[14px] md:grid-cols-3">
        {ITEMS.map(({ id, icon: Icon }) => (
          <li
            key={id}
            className="rounded-[22px] bg-[var(--color-surface)] p-[clamp(20px,2.6vw,28px)]"
          >
            <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-[#0A0A0A] text-[var(--color-mint)]">
              <Icon size={21} aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-[19px] font-bold tracking-[-0.02em] rtl:tracking-normal">
              {t(`${id}.title`)}
            </h3>
            <p className="mt-2 text-[14.5px] leading-[1.65] text-[var(--color-body)]">
              {t(`${id}.body`)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
