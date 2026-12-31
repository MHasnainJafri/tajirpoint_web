import type { Guide, GuideBlock } from "./types";
import { BRAND_NAME } from "@/lib/config/brand";
import fbrPosIntegration from "./fbr-pos-integration";
import digitalKhata from "./digital-khata";
import chooseRestaurantPos from "./choose-restaurant-pos";
import stockCounting from "./stock-counting";
import restaurantOpeningChecklist from "./restaurant-opening-checklist";
import excelToPos from "./excel-to-pos";
import bestPosSoftwarePakistan from "./best-pos-software-pakistan";
import restaurantFoodCost from "./restaurant-food-cost";
import praSrbPosIntegration from "./pra-srb-pos-integration";
import whatsNewDecember2026 from "./whats-new-december-2026";
import loadSheddingPos from "./load-shedding-pos";
import kiryanaStoreSoftware from "./kiryana-store-software";
import vanSalesDistribution from "./van-sales-distribution";
import whatIsAPosSystem from "./what-is-a-pos-system";
import { TOPICS, topicForCategory, type Topic } from "./topics";
import { URDU_GUIDES } from "./i18n/ur";

export type { Guide, PostKind } from "./types";
export { TOPICS, getTopic, topicPath, type Topic } from "./topics";

/** Every guide, in the order the hub lists them. */
export const GUIDES: readonly Guide[] = [
  bestPosSoftwarePakistan,
  whatIsAPosSystem,
  fbrPosIntegration,
  praSrbPosIntegration,
  chooseRestaurantPos,
  restaurantOpeningChecklist,
  restaurantFoodCost,
  digitalKhata,
  kiryanaStoreSoftware,
  stockCounting,
  vanSalesDistribution,
  excelToPos,
  loadSheddingPos,
  whatsNewDecember2026,
];

export const GUIDE_SLUGS: readonly string[] = GUIDES.map((g) => g.slug);

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

/**
 * The guide as read on a `locale` page: the Urdu copy on /ur when there is
 * one, else the English guide.
 */
export function guideFor(slug: string, locale: string): Guide | undefined {
  return (locale === "ur" ? URDU_GUIDES[slug] : undefined) ?? getGuide(slug);
}

/** True when the guide has an Urdu copy at /ur/guides/<slug>. */
export function hasUrduGuide(slug: string): boolean {
  return slug in URDU_GUIDES;
}

/** "guide" unless the post says otherwise. */
export function postKind(g: Guide): "guide" | "news" {
  return g.kind ?? "guide";
}

/** Every post, newest first (by first publish date, then title). */
export const POSTS_BY_DATE: readonly Guide[] = [...GUIDES].sort(
  (a, b) => b.datePublished.localeCompare(a.datePublished) || a.title.localeCompare(b.title)
);

/** The topic a post belongs to. Every category must map to one (see topics.ts). */
export function topicOf(g: Guide): Topic {
  const t = topicForCategory(g.category);
  if (!t) throw new Error(`Guide ${g.slug}: category "${g.category}" has no topic in topics.ts`);
  return t;
}

/** Posts in one topic, newest first. */
export function postsInTopic(slug: string): Guide[] {
  return POSTS_BY_DATE.filter((g) => topicOf(g).slug === slug);
}

/** Topics that have at least one post: only these get a page and a link. */
export const TOPICS_WITH_POSTS: readonly Topic[] = TOPICS.filter((t) =>
  GUIDES.some((g) => topicForCategory(g.category)?.slug === t.slug)
);

/** The newest dateModified of any post (hub, feed and sitemap "updated"). */
export const LATEST_POST_DATE: string = GUIDES.map((g) => g.dateModified)
  .sort()
  .at(-1)!;

/** The hub's own copy (English; the posts are not translated yet). */
export const GUIDES_HUB = {
  path: "/guides",
  title: "Blog: guides and news for shop and restaurant owners",
  seoTitle: "Blog: Guides for Shop & Restaurant Owners",
  seoDescription:
    "Practical guides and product news for shop and restaurant owners: FBR and PRA rules, digital khata, stock, food cost, choosing a POS and what's new.",
  intro:
    "Plain-English guides on the things that cost owners time and money (tax rules, credit, stock, opening and switching systems), plus short news on what changed in the product. Free to read, no sign-up.",
  updated: LATEST_POST_DATE,
} as const;

/** Strips the inline link/bold markup so text can be counted or used in JSON-LD. */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

function blockText(b: GuideBlock): string {
  switch (b.type) {
    case "p":
    case "h3":
      return b.text;
    case "note":
      return `${b.title ?? ""} ${b.text}`;
    case "list":
      return b.items.join(" ");
    case "table":
      return [b.head.join(" "), ...b.rows.map((r) => r.join(" "))].join(" ");
  }
}

/** Words in the guide body, answer box and FAQs. */
export function guideWordCount(g: Guide): number {
  const parts = [
    g.shortAnswer,
    ...g.keyPoints,
    ...g.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)]),
    ...g.faqs.flatMap((f) => [f.q, f.a]),
  ];
  return plainText(parts.join(" ")).split(/\s+/).filter(Boolean).length;
}

/** Reading time at ~200 words a minute, rounded up. */
export function readMinutes(g: Guide): number {
  return Math.max(1, Math.ceil(guideWordCount(g) / 200));
}

/** "2 November 2026" from "2026-11-02" (Urdu month names on Urdu guides). */
export function formatGuideDate(iso: string, locale = "en"): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale === "ur" ? "ur-PK" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Adds the blog's RSS feed (and a post's Markdown copy) to a page's <head>. */
export function withBlogAlternates<T extends { alternates?: unknown }>(
  meta: T,
  markdownPath?: string
): T {
  const alt = (meta.alternates ?? {}) as Record<string, unknown>;
  return {
    ...meta,
    alternates: {
      ...alt,
      types: {
        "application/rss+xml": [{ url: "/feed.xml", title: `${BRAND_NAME} blog` }],
        ...(markdownPath ? { "text/markdown": markdownPath } : {}),
      },
    },
  };
}
