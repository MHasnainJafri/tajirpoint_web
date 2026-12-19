import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostCard } from "@/components/marketing/guides/PostCard";
import { GUIDES_HUB, POSTS_BY_DATE } from "@/content/guides";
import { authorBio, authorInitials, authorPath, authorSlug } from "@/content/guides/author";
import { BRAND_NAME, brand } from "@/lib/config/brand";
import { authorProfileSchema } from "@/lib/marketing/guide-schema";
import { buildMetadata } from "@/lib/seo/metadata";
import { pageBreadcrumbs } from "@/lib/seo/schemas";
import { assertPageShown, isPageShown } from "@/lib/config/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  const slug = authorSlug();
  return slug ? [{ author: slug }] : [];
}

type Params = Promise<{ locale: string; author: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, author } = await params;
  const path = authorPath();
  if (!path || author !== authorSlug()) return {};
  return buildMetadata({
    title: `${brand.founderName}, ${brand.founderTitle}`,
    description: `${brand.founderName}, ${brand.founderTitle.toLowerCase()} of ${BRAND_NAME}, writes and checks the guides, POS comparisons and product news on the ${BRAND_NAME} blog.`,
    path,
    locale,
    type: "website",
  });
}

export default async function AuthorPage({ params }: { params: Params }) {
  const { locale, author } = await params;
  setRequestLocale(locale);
  assertPageShown(GUIDES_HUB.path);
  const path = authorPath();
  if (!path || author !== authorSlug()) notFound();
  const posts = POSTS_BY_DATE.filter((g) => isPageShown(`/guides/${g.slug}`));
  const profile = authorProfileSchema(locale);

  return (
    <div lang={locale === "en" ? undefined : "en"} dir={locale === "en" ? undefined : "ltr"}>
      <JsonLd
        schema={[
          ...(profile ? [profile] : []),
          pageBreadcrumbs(locale, [
            ["Blog", GUIDES_HUB.path],
            [brand.founderName, path],
          ]),
        ]}
      />

      <div className="mx-auto max-w-[1180px] px-4 pb-[90px] md:px-6" style={{ overflowX: "clip" }}>
        <nav aria-label="Breadcrumb" className="pt-5 text-[12.5px] text-[var(--color-muted)]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/"
                className="max-md:inline-flex max-md:min-h-[44px] max-md:items-center hover:text-[var(--color-ink)]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={GUIDES_HUB.path}
                className="max-md:inline-flex max-md:min-h-[44px] max-md:items-center hover:text-[var(--color-ink)]"
              >
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-[var(--color-ink)]">
              {brand.founderName}
            </li>
          </ol>
        </nav>

        <header className="flex max-w-[860px] flex-col gap-6 pb-[clamp(28px,5vw,48px)] pt-[clamp(24px,4vw,48px)] sm:flex-row sm:items-start">
          <span
            aria-hidden="true"
            className="flex h-[88px] w-[88px] flex-none items-center justify-center rounded-full border border-[var(--color-mint-line)] bg-[var(--color-mint-soft)] text-[30px] font-extrabold tracking-[-0.03em] text-[var(--color-mint-2)]"
          >
            {authorInitials()}
          </span>
          <div>
            <div className="eyebrow">Author</div>
            <h1 className="mt-2 text-[clamp(30px,4.4vw,46px)] font-extrabold leading-[1.08] tracking-[-0.035em]">
              {brand.founderName}
            </h1>
            <p className="mt-1 text-[16px] font-semibold text-[var(--color-ink-3)]">
              {brand.founderTitle}, {BRAND_NAME}
            </p>
            {authorBio().map((p) => (
              <p
                key={p}
                className="mt-4 max-w-[64ch] text-[16.5px] leading-[1.65] text-[var(--color-body)]"
              >
                {p}
              </p>
            ))}
            <p className="mt-4 text-[14px]">
              <Link
                href="/about"
                className="font-semibold text-[var(--color-mint-2)] underline underline-offset-[3px]"
              >
                About {BRAND_NAME}
              </Link>
            </p>
          </div>
        </header>

        <h2 className="text-[clamp(22px,3vw,30px)] font-bold tracking-[-0.03em]">
          Posts by {brand.founderName} ({posts.length})
        </h2>
        <ul className="mt-5 grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-4">
          {posts.map((g) => (
            <li key={g.slug}>
              <PostCard post={g} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
