import { BRAND_NAME, brand } from "@/lib/config/brand";
import { siteConfig } from "@/lib/config/site";
import { formatGuideDate, postKind, topicOf, type Guide } from "./index";
import type { GuideBlock } from "./types";

/**
 * A post as clean Markdown, for AI tools and readers that want text without
 * the page around it: served at /guides/<slug>.md and joined into
 * /llms-full.txt. Internal links become absolute so they work out of context.
 */

const abs = (text: string) =>
  text.replace(/\]\((\/[^)]*)\)/g, (_m, p: string) => `](${siteConfig.url}${p})`);

function cell(text: string): string {
  return abs(text).replace(/\|/g, "\\|").replace(/\n/g, " ");
}

function block(b: GuideBlock): string {
  switch (b.type) {
    case "p":
      return abs(b.text);
    case "h3":
      return `### ${b.text}`;
    case "note":
      return `> **${b.title ?? (b.tone === "warn" ? "Watch out" : "Note")}:** ${abs(b.text)}`;
    case "list":
      return b.items.map((it, i) => `${b.ordered ? `${i + 1}.` : "-"} ${abs(it)}`).join("\n");
    case "table":
      return [
        `*${b.caption}*`,
        "",
        `| ${b.head.map(cell).join(" | ")} |`,
        `| ${b.head.map(() => "---").join(" | ")} |`,
        ...b.rows.map((r) => `| ${r.map(cell).join(" | ")} |`),
      ].join("\n");
  }
}

export function guideMarkdown(g: Guide): string {
  const url = `${siteConfig.url}/guides/${g.slug}`;
  const author = brand.founderName
    ? `${brand.founderName}, ${brand.founderTitle}, ${BRAND_NAME}`
    : `${BRAND_NAME} team`;
  const out: string[] = [
    `# ${g.title}`,
    "",
    `- URL: ${url}`,
    `- Type: ${postKind(g) === "news" ? "News" : "Guide"} (${topicOf(g).name})`,
    `- Author: ${author}`,
    `- Published: ${formatGuideDate(g.datePublished)}`,
    ...(g.dateModified !== g.datePublished
      ? [`- Updated: ${formatGuideDate(g.dateModified)}`]
      : []),
    "",
    abs(g.summary),
    "",
    `## ${postKind(g) === "news" ? "In short" : "Short answer"}`,
    "",
    abs(g.shortAnswer),
  ];
  if (g.keyPoints.length) out.push("", ...g.keyPoints.map((k) => `- ${k}`));
  for (const s of g.sections) {
    out.push("", `## ${s.heading}`);
    for (const b of s.blocks) out.push("", block(b));
  }
  if (g.faqs.length) {
    out.push("", "## Questions people ask");
    for (const f of g.faqs) out.push("", `### ${f.q}`, "", abs(f.a));
  }
  if (g.sources?.length) {
    out.push("", "## Sources", "");
    if (g.checked) out.push(`Checked on ${g.checked}.`, "");
    out.push(...g.sources.map((s) => `- ${s.publisher}: [${s.label}](${s.url})`));
  }
  return `${out.join("\n")}\n`;
}
