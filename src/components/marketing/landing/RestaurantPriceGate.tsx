"use client";

import type { ReactNode } from "react";
import { usePakistanVisitor } from "./PkrPrice";

/**
 * Shows the restaurant plan's rupee prices to visitors in Pakistan and
 * "price on request" to everyone else. Both blocks are rendered on the
 * server; this only picks one after hydration (same check as PkrPrice), so
 * the static HTML is the same for every visitor.
 */
export function RestaurantPriceGate({ pk, other }: { pk: ReactNode; other: ReactNode }) {
  return usePakistanVisitor() ? <>{pk}</> : <>{other}</>;
}
