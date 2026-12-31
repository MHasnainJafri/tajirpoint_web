"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  isPakistanVisitor,
  priceRegion,
  readVisitorHints,
  type PriceRegion,
} from "@/lib/marketing/pk-visitor";
import { brand } from "@/lib/config/brand";

/**
 * True once hydrated in a browser that looks like Pakistan. Always false on
 * the server and on the first client render, so the static HTML and the
 * hydration pass match; the PKR line appears right after.
 */
export function usePakistanVisitor(): boolean {
  const [pk, setPk] = useState(false);
  useEffect(() => {
    // Reading the browser has to wait for hydration (static HTML is the same
    // for every visitor), so this one-time set in an effect is intended.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPk(isPakistanVisitor(readVisitorHints()));
  }, []);
  return pk;
}

/**
 * "Rs 4,500 / month" under the USD price, for visitors in Pakistan only, and
 * only when the plan has a PKR price for this cadence. Renders nothing
 * otherwise, so a USD-only catalogue looks exactly as before.
 *
 * The server formats the amount (`pkrLabel`, from pkrAmount + formatPkr in
 * lib/api/plans): importing lib/api/plans here would ship zod to the browser,
 * and passing the whole plan would put it in the page payload.
 */
export function PkrPrice({
  amount,
  period,
  className = "",
}: {
  /** "Rs 4,500", or null when the plan has no PKR price for this cadence. */
  amount: string | null;
  /** "/ month" or "/ year", already translated. */
  period?: string;
  className?: string;
}) {
  const pk = usePakistanVisitor();
  // A build for another market never shows rupees.
  if (!brand.isPakistan || !pk || amount === null) return null;
  return (
    <span className={className}>
      {/* The amount stays left-to-right inside Urdu/Arabic text. */}
      <bdi dir="ltr" className="whitespace-nowrap">
        {amount}
      </bdi>
      {period ? <> {period}</> : null}
    </span>
  );
}

/**
 * The dollar price for the visitor's country, for a plan we quote abroad, and
 * *fallback* ("Price on request") where no price is set or while the page loads.
 */
export function RegionPrice({
  prices,
  period,
  fallback,
  className = "",
  periodClassName = "",
}: {
  prices: Record<PriceRegion, string | null>;
  period: string;
  fallback: string;
  className?: string;
  periodClassName?: string;
}) {
  const [region, setRegion] = useState<PriceRegion | null>(null);
  useEffect(() => {
    // Same one-time read after hydration as usePakistanVisitor.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRegion(priceRegion(readVisitorHints()));
  }, []);
  const price = region ? prices[region] : null;
  if (!price) return <span className="text-[22px] font-extrabold leading-tight">{fallback}</span>;
  return (
    <>
      <bdi dir="ltr" className={className}>
        {price}
      </bdi>
      <span className={periodClassName}>{period}</span>
    </>
  );
}

/**
 * Rupees instead of dollars, in Pakistan (owner, 14 Dec 2026: "in Pakistan
 * the prices should be in PKR"). Shows `pkr` for visitors in Pakistan, or
 * always when `force` (the Pakistani pages), when the plan has a rupee price
 * for this cadence; otherwise `usd`. A build for another market never shows
 * rupees.
 */
export function PkPriceSwap({
  usd,
  pkr,
  force = false,
}: {
  usd: ReactNode;
  pkr: ReactNode | null;
  force?: boolean;
}) {
  const visitor = usePakistanVisitor();
  const showPkr = brand.isPakistan && pkr != null && (force || visitor);
  return <>{showPkr ? pkr : usd}</>;
}
