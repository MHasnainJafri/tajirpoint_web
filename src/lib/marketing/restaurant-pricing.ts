/**
 * The restaurant plan's prices, in Pakistani rupees (owner, 14 Dec 2026).
 *
 * Not a backend plan row: it is sold with an on-site setup and maintenance,
 * not checked out online. These figures must match the sales PDF
 * (documents/sales/faisalabad-restaurants-2026-12-13/Tajir-Point-Restaurant-Pricing.pdf).
 * Change them here and every page that shows the restaurant plan follows.
 */
export const RESTAURANT_PRICING_PKR = {
  /** First 6 months: full setup + maintenance + the full system. */
  first6Months: 80_000,
  /** Every 6 months after the first. */
  every6Months: 50_000,
  /** Month by month, after the first 6 months. */
  monthly: 15_000,
} as const;

export function formatRs(amount: number): string {
  return `Rs ${new Intl.NumberFormat("en-US").format(amount)}`;
}
