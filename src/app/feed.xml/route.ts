import { BRAND_NAME, brand } from "@/lib/config/brand";
import { siteConfig } from "@/lib/config/site";
import { GUIDES_HUB, POSTS_BY_DATE, plainText, topicOf } from "@/content/guides";
import { isPageShown } from "@/lib/config/pages";

// The blog's RSS 2.0 feed, at /feed.xml and /guides/rss.xml (a rewrite in
// next.config.ts). Dotted paths, so the locale proxy skips them. Linked from
// the <head> of every page as rel="alternate" so readers and crawlers find it.
export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const rfc822 = (iso: string) => new Date(`${iso}T09:00:00Z`).toUTCString();

export function GET() {
  if (!isPageShown(GUIDES_HUB.path)) return new Response("Not found", { status: 404 });
  const posts = POSTS_BY_DATE.filter((g) => isPageShown(`/guides/${g.slug}`));
  const author = brand.founderName ? `${brand.founderName}` : `${BRAND_NAME} team`;
  const items = posts
    .map((g) => {
      const url = `${siteConfig.url}/guides/${g.slug}`;
      return `    <item>
      <title>${esc(g.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfc822(g.datePublished)}</pubDate>
      <dc:creator>${esc(author)}</dc:creator>
      <category>${esc(topicOf(g).name)}</category>
      <description>${esc(plainText(g.shortAnswer))}</description>
    </item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(`${BRAND_NAME} blog`)}</title>
    <link>${siteConfig.url}${GUIDES_HUB.path}</link>
    <atom:link href="${siteConfig.url}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>${esc(GUIDES_HUB.seoDescription)}</description>
    <language>en</language>
    <lastBuildDate>${rfc822(GUIDES_HUB.updated)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
