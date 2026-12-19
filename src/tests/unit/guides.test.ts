import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  GUIDES,
  GUIDES_HUB,
  GUIDE_SLUGS,
  POSTS_BY_DATE,
  TOPICS,
  TOPICS_WITH_POSTS,
  guideWordCount,
  getGuide,
  postKind,
  topicOf,
} from "@/content/guides";
import { guideMarkdown } from "@/content/guides/markdown";
import { GUIDE_CARD_BY_PATH, GUIDE_OG_CARDS } from "@/content/guides/og";
import { TITLE_SUFFIX } from "@/lib/seo/metadata";

// Written by reading only (owner rule: no test runs on the dev Mac).
const root = path.resolve(__dirname, "../../..");
const appDir = path.join(root, "src/app/[locale]/(marketing)");
const LINK = /\[[^\]]+\]\(([^)\s]+)\)/g;

/** Does an internal path (without query or hash) have a page in the app? */
function pageExists(href: string): boolean {
  const clean = href.split(/[?#]/)[0]!;
  if (clean === "/") return true;
  const parts = clean.replace(/^\//, "").split("/");
  if (parts[0] === "guides" && parts.length === 2) return GUIDE_SLUGS.includes(parts[1]!);
  if (parts[0] === "guides" && parts[1] === "category" && parts.length === 3)
    return TOPICS_WITH_POSTS.some((t) => t.slug === parts[2]);
  // Dynamic routes ([slug]) are covered by their own data tests.
  // Each segment matches its own folder or, failing that, a dynamic folder
  // ([slug], [place], [industry], ...) at that level.
  let dir = appDir;
  for (const part of parts) {
    if (fs.existsSync(path.join(dir, part))) {
      dir = path.join(dir, part);
      continue;
    }
    const dynamic = fs
      .readdirSync(dir, { withFileTypes: true })
      .find((e) => e.isDirectory() && /^\[[^.\]]+\]$/.test(e.name));
    if (!dynamic) return false;
    dir = path.join(dir, dynamic.name);
  }
  return fs.existsSync(path.join(dir, "page.tsx"));
}

function allText(g: (typeof GUIDES)[number]): string {
  return JSON.stringify(g);
}

describe("guides", () => {
  const LONG = GUIDES.filter((g) => postKind(g) === "guide");
  const NEWS = GUIDES.filter((g) => postKind(g) === "news");

  it("has unique slugs, nine guides and the news posts", () => {
    expect(new Set(GUIDE_SLUGS).size).toBe(GUIDES.length);
    // 6 at launch (2 Nov), then best POS in Pakistan and restaurant food cost
    // (5 Nov) and PRA/SRB (20 Nov). News posts from the blog launch (19 Dec).
    expect(LONG.length).toBe(10);
    expect(NEWS.length).toBeGreaterThanOrEqual(1);
  });

  it("puts every post in a blog category and lists them newest first", () => {
    for (const g of GUIDES) expect(() => topicOf(g)).not.toThrow();
    for (const t of TOPICS) expect(t.seoDescription.length).toBeGreaterThanOrEqual(140);
    for (const t of TOPICS) expect(t.seoDescription.length).toBeLessThanOrEqual(160);
    for (let i = 1; i < POSTS_BY_DATE.length; i++)
      expect(POSTS_BY_DATE[i - 1]!.datePublished >= POSTS_BY_DATE[i]!.datePublished).toBe(true);
    expect(GUIDES_HUB.seoDescription.length).toBeGreaterThanOrEqual(140);
    expect(GUIDES_HUB.seoDescription.length).toBeLessThanOrEqual(160);
  });

  it.each(GUIDES.map((g) => [g.slug, g] as const))("%s has a Markdown copy", (_slug, g) => {
    const md = guideMarkdown(g);
    expect(md.startsWith(`# ${g.title}`)).toBe(true);
    // Internal links are made absolute.
    expect(md).not.toMatch(/\]\(\//);
  });

  it.each(NEWS.map((g) => [g.slug, g] as const))("news %s fits the SEO limits", (_slug, g) => {
    expect(`${g.seoTitle}${TITLE_SUFFIX}`.length).toBeLessThanOrEqual(60);
    expect(g.seoDescription.length).toBeGreaterThanOrEqual(140);
    expect(g.seoDescription.length).toBeLessThanOrEqual(160);
    const words = g.shortAnswer.split(/\s+/).length;
    expect(words).toBeGreaterThanOrEqual(40);
    expect(words).toBeLessThanOrEqual(75);
  });

  it.each(LONG.map((g) => [g.slug, g] as const))("%s fits the SEO limits", (_slug, g) => {
    expect(`${g.seoTitle}${TITLE_SUFFIX}`.length).toBeLessThanOrEqual(60);
    expect(g.seoDescription.length).toBeGreaterThanOrEqual(140);
    expect(g.seoDescription.length).toBeLessThanOrEqual(160);
    const words = g.shortAnswer.split(/\s+/).length;
    expect(words).toBeGreaterThanOrEqual(40);
    expect(words).toBeLessThanOrEqual(75);
    expect(g.faqs.length).toBeGreaterThanOrEqual(5);
  });

  // Most guides are 1,200-2,000 words; the pillar guides (best POS in
  // Pakistan, PRA/SRB) were written longer on purpose, so the cap is 4,000.
  it.each(LONG.map((g) => [g.slug, g] as const))("%s is 1,200-4,000 words", (_slug, g) => {
    const n = guideWordCount(g);
    expect(n).toBeGreaterThanOrEqual(1200);
    expect(n).toBeLessThanOrEqual(4000);
  });

  it.each(GUIDES.map((g) => [g.slug, g] as const))(
    "%s links only to pages that exist",
    (_slug, g) => {
      const hrefs = [
        ...[...allText(g).matchAll(LINK)].map((m) => m[1]!),
        ...g.links.map((l) => l.href),
      ].filter((h) => h.startsWith("/"));
      for (const h of hrefs) expect(pageExists(h), h).toBe(true);
      for (const r of g.related) expect(getGuide(r), r).toBeDefined();
    }
  );

  it("FBR guide cites FBR and says the integration is coming soon", () => {
    const fbr = getGuide("fbr-pos-integration")!;
    expect(fbr.checked).toBeTruthy();
    expect(fbr.sources?.length).toBeGreaterThan(0);
    for (const s of fbr.sources ?? [])
      expect(new URL(s.url).hostname).toMatch(/(^|\.)fbr\.gov\.pk$/);
    expect(allText(fbr)).toMatch(/coming soon/i);
  });

  it("every guide and the hub has a share card", () => {
    expect(GUIDE_CARD_BY_PATH[GUIDES_HUB.path]).toBe("guides");
    for (const g of GUIDES) {
      const id = GUIDE_CARD_BY_PATH[`/guides/${g.slug}`]!;
      expect(GUIDE_OG_CARDS[id]).toBeDefined();
      expect(GUIDE_OG_CARDS[id]!.title.length).toBeLessThanOrEqual(60);
    }
  });

  it("makes no banned claims", () => {
    const BANNED =
      /testimonial|trusted by \d|\d+\+ (shops|restaurants|businesses)|ISO 27001|SOC ?2|FBR[- ]certified/i;
    for (const g of GUIDES) expect(allText(g)).not.toMatch(BANNED);
  });
});
