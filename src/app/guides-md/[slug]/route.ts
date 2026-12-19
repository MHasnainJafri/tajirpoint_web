import { getGuide, GUIDE_SLUGS } from "@/content/guides";
import { guideMarkdown } from "@/content/guides/markdown";
import { isPageShown } from "@/lib/config/pages";
import { siteConfig } from "@/lib/config/site";

// Served at /guides/<slug>.md through a rewrite in next.config.ts (a dotted
// path, so the locale proxy skips it). Plain Markdown of one post, for AI
// tools and anyone who wants the text without the page around it.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_SLUGS.filter((slug) => isPageShown(`/guides/${slug}`)).map((slug) => ({ slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide || !isPageShown(`/guides/${slug}`)) return new Response("Not found", { status: 404 });
  return new Response(guideMarkdown(guide), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      // The HTML page is the one to index; this is the same text.
      "X-Robots-Tag": "noindex",
      Link: `<${siteConfig.url}/guides/${slug}>; rel="canonical"`,
    },
  });
}
