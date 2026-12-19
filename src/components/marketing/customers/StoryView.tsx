import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { CtaPanel } from "@/components/design/primitives";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Tick } from "@/components/marketing/landing/Stroke";
import { siteConfig } from "@/lib/config/site";
import { canonicalUrl } from "@/lib/seo/metadata";
import { ORG_ID, SOFTWARE_ID, WEBSITE_ID } from "@/lib/seo/schemas";
import { ogImageForPath } from "@/lib/seo/og-cards";
import { CUSTOMERS_HUB, storyPath, type CustomerStory } from "@/content/customers";
import { BRAND_NAME } from "@/lib/config/brand";

const h2 = "text-[clamp(22px,2.8vw,30px)] font-bold leading-[1.2] tracking-[-0.025em] text-balance";
const card =
  "min-w-0 rounded-[18px] border border-[var(--color-line-2)] bg-white p-[clamp(16px,2.4vw,24px)] shadow-[var(--shadow-card)]";

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** One customer story. Server component, English copy (like the guides). */
export function StoryView({ story, locale }: { story: CustomerStory; locale: string }) {
  const path = storyPath(story.slug);
  const url = canonicalUrl(path, locale);
  const image = ogImageForPath(path);

  return (
    <div lang={locale === "en" ? undefined : "en"} dir={locale === "en" ? undefined : "ltr"}>
      <JsonLd
        schema={
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${url}#article`,
            headline: story.headline,
            description: story.seo.description,
            url,
            mainEntityOfPage: url,
            ...(image && { image: `${siteConfig.url}${image}` }),
            inLanguage: "en",
            datePublished: story.datePublished,
            dateModified: story.dateModified,
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            isPartOf: { "@id": WEBSITE_ID },
            articleSection: "Customer stories",
            about: [
              {
                "@type": "LocalBusiness",
                name: story.name,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: story.city,
                  addressCountry: story.country,
                },
                ...(story.links[0] && { url: story.links[0].url }),
              },
              { "@id": SOFTWARE_ID },
            ],
          } as never
        }
      />
      <Breadcrumbs
        items={[
          { label: "Customers", href: CUSTOMERS_HUB.path },
          { label: story.name, href: path },
        ]}
      />

      <div
        className="mx-auto max-w-[1240px] px-[clamp(16px,3vw,24px)]"
        style={{ overflowX: "clip" }}
      >
        <header className="max-w-[860px] pb-8 pt-[clamp(24px,4vw,44px)]">
          <span className="eyebrow">
            Customer story · {story.kind} · {story.city}
          </span>
          <h1 className="mt-4 text-[clamp(30px,4.6vw,50px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-balance">
            {story.headline}
          </h1>
          <p className="mt-5 max-w-[64ch] text-[17px] leading-[1.65] text-[var(--color-body)]">
            {story.intro}
          </p>
          <p className="mt-4 text-[13.5px] text-[var(--color-muted)]">
            By the {BRAND_NAME} team · Published{" "}
            <time dateTime={story.datePublished}>{formatDate(story.datePublished)}</time>
          </p>
        </header>

        {story.quote && (
          <figure className="mb-[clamp(32px,5vw,56px)] max-w-[860px] rounded-[20px] border border-[var(--color-mint-line)] bg-[var(--color-mint-soft)] p-5 md:p-7">
            <blockquote className="text-[clamp(18px,2.2vw,22px)] font-semibold leading-[1.5] text-[var(--color-ink)]">
              <p>“{story.quote.text}”</p>
            </blockquote>
            <figcaption className="mt-4 text-[14px] text-[var(--color-ink-3)]">
              <span className="font-bold text-[var(--color-ink)]">{story.quote.by}</span>
              <span className="text-[var(--color-muted)]"> · {story.quote.note}</span>
            </figcaption>
          </figure>
        )}

        {story.image && (
          <figure className="mb-[clamp(32px,5vw,56px)] max-w-[980px]">
            <Image
              src={story.image.src}
              alt={story.image.alt}
              width={story.image.width}
              height={story.image.height}
              sizes="(min-width: 1024px) 980px, 100vw"
              className="h-auto w-full rounded-[18px] border border-[var(--color-line-2)]"
              priority
            />
            <figcaption className="mt-3 text-[13.5px] text-[var(--color-muted)]">
              {story.image.caption}
            </figcaption>
          </figure>
        )}

        <div className="grid gap-[clamp(32px,5vw,56px)] lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0 max-w-[760px]">
            {story.blocks.map((b, i) => (
              <section key={b.id} aria-labelledby={`${b.id}-title`} className={i ? "mt-12" : ""}>
                <h2 id={`${b.id}-title`} className={h2}>
                  {b.heading}
                </h2>
                {b.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-[16px] leading-[1.75] text-[var(--color-body)]">
                    {p}
                  </p>
                ))}
                {b.bullets && (
                  <ul className="mt-5 flex flex-col gap-[10px]">
                    {b.bullets.map((x) => (
                      <li
                        key={x}
                        className="flex items-start gap-[10px] text-[15px] text-[var(--color-ink)]"
                      >
                        <span className="mt-[2px] flex-none text-[var(--color-mint-2)]">
                          <Tick size={17} />
                        </span>
                        <span className="min-w-0">{x}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <p className="mt-12 rounded-[14px] bg-[var(--color-surface)] px-4 py-3 text-[14px] leading-[1.6] text-[var(--color-ink-3)]">
              {story.disclosure}
            </p>
          </article>

          <aside className="flex min-w-0 flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
            <div className={card}>
              <h2 className="text-[15px] font-bold text-[var(--color-ink)]">{story.name}</h2>
              <dl className="mt-3 flex flex-col gap-3">
                {story.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.5] text-[var(--color-ink)]">
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
              {story.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-block text-[14px] font-semibold text-[var(--color-brand)] underline-offset-2 hover:underline"
                >
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
            <div className={card}>
              <h2 className="text-[15px] font-bold text-[var(--color-ink)]">What they use</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {story.uses.map((u) => (
                  <li
                    key={u}
                    className="rounded-full bg-[var(--color-surface)] px-[10px] py-[5px] text-[13px] font-semibold text-[var(--color-ink-3)]"
                  >
                    {u}
                  </li>
                ))}
              </ul>
              <Link
                href={story.businessPath}
                className="mt-4 inline-block text-[14px] font-semibold text-[var(--color-brand)] underline-offset-2 hover:underline"
              >
                See how it works for restaurants <span aria-hidden="true">→</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <section className="px-[clamp(12px,3vw,24px)] pb-[clamp(56px,8vw,96px)] pt-[clamp(56px,8vw,96px)]">
        <CtaPanel>
          <h2 className="relative mx-auto max-w-[22ch] text-[clamp(26px,3.6vw,44px)] font-extrabold tracking-[-0.03em] text-balance">
            Want the same for your restaurant?
          </h2>
          <p className="relative mx-auto mt-4 max-w-[48ch] text-[16px] leading-[1.6] text-[var(--color-on-dark-2)]">
            Book a free demo and we will set up your menu, your order website and your kitchen
            tickets with you.
          </p>
          <div
            className="relative mt-8 flex flex-wrap justify-center gap-[12px]"
            data-track={`story_${story.slug.replace(/-/g, "_")}_final`}
          >
            <Link
              href="/book-demo"
              className="inline-flex items-center rounded-full bg-[var(--color-mint)] px-7 py-[14px] text-[15.5px] font-bold text-[#0A0A0A]"
            >
              Book a free demo
            </Link>
            <Link
              href="/get-a-call"
              className="inline-flex items-center rounded-full border border-white/30 px-7 py-[14px] text-[15.5px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Get a call back
            </Link>
          </div>
        </CtaPanel>
      </section>
    </div>
  );
}
