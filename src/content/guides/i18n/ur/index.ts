import type { Guide } from "../../types";
import { URDU_GUIDE_SLUGS } from "@/lib/seo/translated-paths";
import digitalKhata from "./digital-khata";
import loadSheddingPos from "./load-shedding-pos";
import stockCounting from "./stock-counting";

/**
 * Urdu copies of guides, by slug (TP-608, 19 Dec 2026). Same slug, sections,
 * links and claims as the English guide; only the words change. The slug list
 * the proxy, sitemap and menus use is URDU_GUIDE_SLUGS in translated-paths.ts:
 * add a guide to both.
 */
export const URDU_GUIDES: Readonly<Record<string, Guide>> = {
  [digitalKhata.slug]: digitalKhata,
  [loadSheddingPos.slug]: loadSheddingPos,
  [stockCounting.slug]: stockCounting,
};

for (const slug of URDU_GUIDE_SLUGS) {
  if (!URDU_GUIDES[slug]) throw new Error(`URDU_GUIDE_SLUGS has ${slug} but no Urdu guide file`);
}
