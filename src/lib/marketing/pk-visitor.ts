/**
 * Is this visitor probably in Pakistan? (TP-491)
 *
 * Decided in the browser only, from the time zone and the browser language,
 * because the pricing pages are static / ISR: the server HTML must be the
 * same for everyone, so nothing here may run during render on the server.
 *
 * Pakistan when the time zone is Asia/Karachi, or a browser language is Urdu
 * (any "ur" tag) or English (Pakistan) "en-PK". A guess, used only to add the
 * PKR price next to USD — never to hide anything.
 */

export interface VisitorHints {
  timeZone?: string;
  languages?: readonly string[];
}

export function isPakistanVisitor(hints: VisitorHints): boolean {
  if (hints.timeZone === "Asia/Karachi") return true;
  return (hints.languages ?? []).some((tag) => {
    const lower = tag.toLowerCase().replace("_", "-");
    return (
      lower === "ur" || lower.startsWith("ur-") || lower === "en-pk" || lower.startsWith("en-pk-")
    );
  });
}

/** The groups of countries the restaurant plans are priced for (30 Dec 2026). */
export type PriceRegion = "low" | "gulf" | "high";

const REGION_ZONES: Record<PriceRegion, readonly string[]> = {
  low: ["Africa/Cairo"],
  // Not Saudi Arabia: we cannot sell there until our e-invoicing link works.
  gulf: ["Asia/Dubai", "Asia/Kuwait", "Asia/Qatar", "Asia/Bahrain", "Asia/Muscat"],
  high: [
    "Europe/London",
    "Europe/Belfast",
    "America/New_York",
    "America/Detroit",
    "America/Chicago",
    "America/Denver",
    "America/Phoenix",
    "America/Los_Angeles",
    "America/Anchorage",
    "Pacific/Honolulu",
  ],
};

/** The visitor's price group from the time zone, or null: then we quote. */
export function priceRegion(hints: VisitorHints): PriceRegion | null {
  const zone = hints.timeZone ?? "";
  const found = (Object.keys(REGION_ZONES) as PriceRegion[]).find((r) =>
    REGION_ZONES[r].includes(zone)
  );
  return found ?? null;
}

/** The current browser's hints. Call only on the client (inside an effect). */
export function readVisitorHints(): VisitorHints {
  let timeZone = "";
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    /* very old browsers */
  }
  const languages =
    typeof navigator === "undefined"
      ? []
      : navigator.languages?.length
        ? navigator.languages
        : [navigator.language].filter(Boolean);
  return { timeZone, languages };
}
