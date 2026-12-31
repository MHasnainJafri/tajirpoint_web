import { z } from "zod";
import { brand } from "@/lib/config/brand";

/**
 * What can be added to a plan, with its monthly price (owner, 30 Dec 2026).
 * Read from the backend like the plans, so a price edited in the console
 * reaches the site by itself. Null on any failure and on a backend that sells
 * no extras: the section is then left out, never shown with a typed price.
 */
const ExtraSchema = z.object({
  code: z.string(),
  name: z.string(),
  description: z.string().default(""),
  unit: z.string().default(""),
  min_quantity: z.number().int().default(1),
  /** Only this many in each branch are charged; any more are free. */
  max_charged_per_shop: z.number().int().nullish(),
  /** People covered by 1, 2, ... of it: the field team's [5, 15]. */
  covers: z.array(z.number().int()).default([]),
  pkr_monthly_price: z.string().nullish(),
  usd_monthly_price: z.string().nullish(),
  included_in: z.array(z.string()).default([]),
});

export type PlanExtra = z.infer<typeof ExtraSchema>;

export async function getPlanExtras(): Promise<PlanExtra[] | null> {
  // Another market's build has its own packages; these are Tajir Point's.
  if (!brand.isDefault) return null;
  try {
    const res = await fetch(`${brand.apiOrigin}/api/v1/public/plan-extras/`, {
      next: { revalidate: 300, tags: ["plans"] },
    });
    if (!res.ok) return null;
    const parsed = z.object({ extras: z.array(ExtraSchema) }).safeParse(await res.json());
    return parsed.success && parsed.data.extras.length > 0 ? parsed.data.extras : null;
  } catch {
    return null;
  }
}

/** The price above zero as a number, or null when it is not sold in that currency. */
export function extraAmount(extra: PlanExtra, currency: "PKR" | "USD"): number | null {
  const n = Number(currency === "PKR" ? extra.pkr_monthly_price : extra.usd_monthly_price);
  return Number.isFinite(n) && n > 0 ? n : null;
}
