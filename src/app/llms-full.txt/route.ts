import { BRAND_NAME } from "@/lib/config/brand";
import { siteConfig } from "@/lib/config/site";
import { POSTS_BY_DATE } from "@/content/guides";
import { guideMarkdown } from "@/content/guides/markdown";
import { isPageShown } from "@/lib/config/pages";

// Served at /llms-full.txt (a dotted path, so the locale proxy skips it).
// The llms.txt companion with the full text of every blog post, so an AI tool
// can read them in one request. Same rules as the posts: English only.
export const dynamic = "force-static";

export function GET() {
  const posts = POSTS_BY_DATE.filter((g) => isPageShown(`/guides/${g.slug}`));
  const head = `# ${BRAND_NAME}: full text of the blog

> Every guide and news post from ${siteConfig.url}/guides, newest first.
> The short index of the whole site is ${siteConfig.url}/llms.txt.
`;
  const body = posts.map(guideMarkdown).join("\n---\n\n");
  return new Response(`${head}\n${body}`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
