"use client";

import { useLocale } from "next-intl";
import { SiteLink as Link } from "@/components/marketing/SiteLink";
import { REGION_COOKIE, REGION_COOKIE_MAX_AGE } from "@/lib/seo/regions";

const LABELS: Record<string, { region: string; global: string; pakistan: string }> = {
  en: { region: "Region", global: "Global (USD)", pakistan: "Pakistan" },
  ur: { region: "علاقہ", global: "عالمی (USD)", pakistan: "پاکستان" },
  ar: { region: "المنطقة", global: "عالمي (USD)", pakistan: "باكستان" },
};

/**
 * Footer region switch: real links (crawlable, and what hreflang points at),
 * plus a cookie so a visitor who picks Global is never sent back to /pk by the
 * home-page country redirect (src/proxy.ts, off unless GEO_REDIRECT=on).
 */
export function RegionLinks({ className }: { className?: string }) {
  const locale = useLocale();
  const t = LABELS[locale] ?? LABELS.en!;
  const remember = (region: "global" | "pk") => () => {
    document.cookie = `${REGION_COOKIE}=${region}; path=/; max-age=${REGION_COOKIE_MAX_AGE}; samesite=lax`;
  };
  return (
    <span className={className}>
      <span>{t.region}:</span>{" "}
      <Link href="/" onClick={remember("global")} className="hover:text-[var(--color-ink)]">
        {t.global}
      </Link>
      <span aria-hidden="true"> · </span>
      <Link
        href="/pk"
        onClick={remember("pk")}
        hrefLang="en-PK"
        className="hover:text-[var(--color-ink)]"
      >
        {t.pakistan}
      </Link>
    </span>
  );
}
