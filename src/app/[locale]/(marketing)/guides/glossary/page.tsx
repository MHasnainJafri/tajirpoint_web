import type { Metadata } from "next";
import type { DefinedTermSet, WithContext } from "schema-dts";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { GUIDES_HUB, getGuide, withBlogAlternates } from "@/content/guides";
import { GLOSSARY, GLOSSARY_PAGE } from "@/content/guides/glossary";
import { buildMetadata, canonicalUrl } from "@/lib/seo/metadata";
import { ORG_ID, WEBSITE_ID, pageBreadcrumbs } from "@/lib/seo/schemas";
import { assertPageShown, isPageShown } from "@/lib/config/pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return withBlogAlternates(
    buildMetadata({
      title: GLOSSARY_PAGE.seoTitle,
      description: GLOSSARY_PAGE.seoDescription,
      path: GLOSSARY_PAGE.path,
      locale,
    })
  );
}

export default async function GlossaryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  assertPageShown(GLOSSARY_PAGE.path);
  const url = canonicalUrl(GLOSSARY_PAGE.path, locale);

  /* eslint-disable @typescript-eslint/no-explicit-any */
  const schema: WithContext<DefinedTermSet> = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${url}#terms`,
    name: GLOSSARY_PAGE.title,
    description: GLOSSARY_PAGE.seoDescription,
    url,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID } as any,
    publisher: { "@id": ORG_ID } as any,
    hasDefinedTerm: GLOSSARY.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${t.id}`,
      name: t.term,
      ...(t.alsoCalled?.length ? { alternateName: t.alsoCalled } : {}),
      description: t.definition,
      inDefinedTermSet: `${url}#terms`,
    })) as any,
  };
  /* eslint-enable @typescript-eslint/no-explicit-any */

  return (
    <div lang={locale === "en" ? undefined : "en"} dir={locale === "en" ? undefined : "ltr"}>
      <JsonLd
        schema={[
          schema,
          pageBreadcrumbs(locale, [
            ["Blog", GUIDES_HUB.path],
            ["Glossary", GLOSSARY_PAGE.path],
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
              Glossary
            </li>
          </ol>
        </nav>

        <header className="max-w-[760px] pb-[clamp(24px,4vw,40px)] pt-[clamp(24px,4vw,48px)]">
          <div className="eyebrow">Glossary · {GLOSSARY.length} terms</div>
          <h1 className="mt-3 text-[clamp(30px,4.4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-balance">
            {GLOSSARY_PAGE.title}
          </h1>
          <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.6] text-[var(--color-body)]">
            {GLOSSARY_PAGE.intro}
          </p>
        </header>

        <dl className="max-w-[820px] divide-y divide-[var(--color-line-2)] border-y border-[var(--color-line-2)]">
          {GLOSSARY.map((t) => {
            const guide =
              t.guide && isPageShown(`/guides/${t.guide}`) ? getGuide(t.guide) : undefined;
            return (
              <div key={t.id} id={t.id} className="scroll-mt-[90px] py-5">
                <dt className="text-[18px] font-bold tracking-[-0.01em] text-[var(--color-ink)]">
                  {t.term}
                  {t.alsoCalled?.length ? (
                    <span className="ml-2 text-[13.5px] font-normal text-[var(--color-muted)]">
                      also: {t.alsoCalled.join(", ")}
                    </span>
                  ) : null}
                </dt>
                <dd className="mt-2 text-[15.5px] leading-[1.65] text-[var(--color-body)]">
                  {t.definition}
                  {guide && (
                    <>
                      {" "}
                      <Link
                        href={`/guides/${guide.slug}`}
                        className="font-semibold text-[var(--color-mint-2)] underline underline-offset-[3px]"
                      >
                        Read: {guide.title}
                      </Link>
                    </>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </div>
  );
}
