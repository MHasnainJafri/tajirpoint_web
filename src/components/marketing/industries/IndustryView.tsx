import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { CtaPanel } from "@/components/design/primitives";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Tick } from "@/components/marketing/landing/Stroke";
import { StatusBadge } from "@/components/marketing/addons/StatusBadge";
import {
  ToneBadge,
  resolveFaqs,
  statusPhrase,
} from "@/components/marketing/locations/LocationView";
import { RelatedGuides } from "@/components/marketing/guides/RelatedGuides";
import { BrandMarks } from "@/components/marketing/BrandMarks";
import { BUSINESSES, OFFER_LINE } from "@/lib/marketing/businesses";
import type { Addon } from "@/lib/marketing/addons";
import { legal, siteConfig, whatsappLink } from "@/lib/config/site";
import { canonicalUrl } from "@/lib/seo/metadata";
import { SOFTWARE_ID, WEBSITE_ID, faqSchema } from "@/lib/seo/schemas";
import { getLocation, locationPath } from "@/content/locations";
import { INDUSTRY_PAGES, industryPath, type IndustryPage } from "@/content/industries";
import { getCustomerStory, storyPath } from "@/content/customers";
import { BRAND_NAME } from "@/lib/config/brand";
import { isPageShown } from "@/lib/config/pages";
import { RestaurantPlan } from "@/components/marketing/landing/RestaurantPlan";
import { RetailPlans } from "@/components/marketing/landing/RetailPlans";

const h2 = "text-[clamp(24px,3.2vw,36px)] font-bold leading-[1.15] tracking-[-0.03em] text-balance";
const card =
  "min-w-0 rounded-[18px] border border-[var(--color-line-2)] bg-white p-[clamp(16px,2.4vw,24px)] shadow-[var(--shadow-card)]";
const pill =
  "inline-block rounded-full border border-[var(--color-line-2)] bg-white px-[14px] py-[8px] text-[13.5px] font-semibold text-[var(--color-ink-3)] transition-colors hover:border-[var(--color-mint-line)] hover:text-[var(--color-ink)]";
const section = "mt-[clamp(56px,8vw,96px)]";

function TickList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 flex flex-col gap-[10px]">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-[10px] text-[14.5px] leading-[1.5] text-[var(--color-ink)]"
        >
          <span className="mt-[1px] flex-none text-[var(--color-mint-2)]">
            <Tick size={17} />
          </span>
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * One business in one country (/pk/restaurants…). Server component,
 * no client JS. English copy, kept left-to-right inside the /ur and /ar
 * chrome like the location pages.
 */
export function IndustryView({
  page,
  locale,
  addons,
}: {
  page: IndustryPage;
  locale: string;
  addons: ReadonlyMap<string, Addon>;
}) {
  const path = industryPath(page);
  const place = getLocation(page.place);
  const placeName = place?.name ?? "Pakistan";
  const business = BUSINESSES.find((b) => b.slug === page.business);
  const faqs = resolveFaqs(page.faqs, statusPhrase(addons));
  const story = page.story ? getCustomerStory(page.story.slug) : undefined;
  const showStory = story && isPageShown(storyPath(story.slug));
  const siblings = INDUSTRY_PAGES.filter((p) => p.place === page.place && p.slug !== page.slug);
  const track = `industry_${page.place}_${page.slug.replace(/-/g, "_")}`;
  const waText = `Hi, I run a ${page.label.toLowerCase().replace(/s$/, "")} in ${placeName}. I'd like to see how ${BRAND_NAME} works for us.`;

  const crumbs = [
    { label: place?.label.en ?? placeName, href: locationPath(page.place) },
    { label: page.label, href: path },
  ];

  return (
    <div lang={locale === "en" ? undefined : "en"} dir={locale === "en" ? undefined : "ltr"}>
      <JsonLd
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${canonicalUrl(path, locale)}#webpage`,
            name: page.seo.title,
            description: page.seo.description,
            url: canonicalUrl(path, locale),
            inLanguage: "en",
            isPartOf: { "@id": WEBSITE_ID },
            about: { "@id": SOFTWARE_ID },
            audience: { "@type": "BusinessAudience", audienceType: page.label },
            spatialCoverage: { "@type": "Country", name: placeName },
            dateModified: page.updated,
          } as never,
          faqSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <Breadcrumbs items={crumbs} />

      <div
        className="mx-auto max-w-[1240px] px-[clamp(16px,3vw,24px)]"
        style={{ overflowX: "clip" }}
      >
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="pb-[clamp(32px,5vw,56px)] pt-[clamp(24px,4vw,48px)]">
          <h1 className="max-w-[22ch] text-[clamp(30px,4.6vw,56px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-balance">
            <span className="eyebrow">{page.hero.eyebrow}</span>
            <span className="sr-only">: </span>
            <span className="mt-4 block">{page.hero.headline}</span>
          </h1>
          <p className="mt-5 max-w-[62ch] text-[16.5px] leading-[1.65] text-[var(--color-body)]">
            {page.hero.sub}
          </p>
          <div className="mt-7 flex flex-wrap gap-[10px]" data-track={`${track}_hero`}>
            <Link
              href="/book-demo"
              className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-[13px] text-[15px] font-bold text-white transition-transform duration-200 hover:-translate-y-[2px]"
            >
              Book a free demo <span aria-hidden="true">→</span>
            </Link>
            <a
              href={siteConfig.signupUrl}
              className="inline-flex items-center rounded-full bg-[var(--color-mint)] px-6 py-[13px] text-[15px] font-bold text-[#0A0A0A] transition-[transform,box-shadow] duration-200 hover:-translate-y-[2px]"
            >
              Get started
            </a>
            <Link
              href="/get-a-call"
              className="inline-flex items-center rounded-full border border-[var(--color-line-2)] bg-white px-6 py-[13px] text-[15px] font-semibold text-[var(--color-ink)]"
            >
              Get a call back
            </Link>
          </div>
          <p className="mt-4 text-[13px] text-[var(--color-muted)]">{OFFER_LINE}</p>
        </section>

        {/* ── At a glance ──────────────────────────────────────── */}
        <section aria-labelledby="glance-title">
          <h2 id="glance-title" className="sr-only">
            At a glance
          </h2>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3">
            {page.facts.map((f) => (
              <div key={f.label} className={card}>
                <dt className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--color-muted)]">
                  {f.label}
                </dt>
                <dd className="mt-2 text-[14.5px] leading-[1.55] text-[var(--color-ink)]">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Walkthrough: one order across real screens ───────── */}
        {page.walkthrough && (
          <section aria-labelledby="walkthrough-title" className={section}>
            <h2 id="walkthrough-title" className={h2}>
              {page.walkthrough.heading}
            </h2>
            {page.walkthrough.intro && (
              <p className="mt-4 max-w-[68ch] text-[15.5px] leading-[1.65] text-[var(--color-body)]">
                {page.walkthrough.intro}
              </p>
            )}
            <ol className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-3">
              {page.walkthrough.steps.map((step) => (
                <li key={step.title} className={`${card} flex flex-col gap-4`}>
                  <div>
                    <h3 className="text-[17px] font-bold tracking-[-0.01em] text-[var(--color-ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--color-body)]">
                      {step.text}
                    </p>
                  </div>
                  <figure className="mt-auto overflow-hidden rounded-[12px] border border-[var(--color-line-2)] bg-[var(--color-bg-3)]">
                    <Image
                      src={step.image.src}
                      alt={step.image.alt}
                      width={step.image.width}
                      height={step.image.height}
                      loading="lazy"
                      sizes={
                        step.image.frame === "phone" ? "260px" : "(max-width: 900px) 100vw, 600px"
                      }
                      className={
                        step.image.frame === "phone"
                          ? "mx-auto block h-auto w-full max-w-[260px]"
                          : "block h-auto w-full"
                      }
                    />
                  </figure>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ── Features ─────────────────────────────────────────── */}
        <section aria-labelledby="features-title" className={section}>
          <h2 id="features-title" className={h2}>
            {page.features.heading}
          </h2>
          {page.features.intro && (
            <p className="mt-4 max-w-[68ch] text-[15.5px] leading-[1.65] text-[var(--color-body)]">
              {page.features.intro}
            </p>
          )}
          <ul className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-3">
            {page.features.items.map((f) => (
              <li key={f.id} className={card}>
                <h3 className="text-[17px] font-bold tracking-[-0.01em] text-[var(--color-ink)]">
                  {f.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--color-body)]">
                  {f.benefit}
                </p>
                {f.marks && <BrandMarks ids={f.marks.ids} label={f.marks.label} className="mt-4" />}
                <TickList items={f.bullets} />
              </li>
            ))}
          </ul>
          {business && (
            <p className="mt-5 text-[14.5px] text-[var(--color-body)]">
              <Link
                href={`/business/${business.slug}`}
                className="font-semibold text-[var(--color-brand)] underline-offset-2 hover:underline"
              >
                See every {business.name.toLowerCase()} feature
              </Link>{" "}
              with screens and apps.
            </p>
          )}
        </section>

        {/* ── Prices (Pakistani industry pages) ────────────────── */}
        {page.business === "restaurants" ? (
          <RestaurantPlan prices="pkr" locale="en" />
        ) : (
          <RetailPlans locale="en" pk />
        )}

        {/* ── Customer story ───────────────────────────────────── */}
        {showStory && story && page.story && (
          <section aria-labelledby="story-title" className={section}>
            <Link
              href={storyPath(story.slug)}
              className={`${card} flex flex-col gap-3 transition-[border-color,transform] duration-200 hover:-translate-y-[2px] hover:border-[var(--color-mint-line)] sm:flex-row sm:items-center sm:justify-between`}
              data-track={`${track}_story`}
            >
              <span className="min-w-0">
                <span className="eyebrow block">Customer story</span>
                <span
                  id="story-title"
                  className="mt-2 block text-[20px] font-bold tracking-[-0.02em] text-[var(--color-ink)]"
                >
                  {story.name}, {story.city}
                </span>
                <span className="mt-1 block text-[14.5px] leading-[1.6] text-[var(--color-body)]">
                  {page.story.line}
                </span>
              </span>
              <span className="flex-none text-[14px] font-semibold text-[var(--color-brand)]">
                Read the story <span aria-hidden="true">→</span>
              </span>
            </Link>
          </section>
        )}

        {/* ── Tax ──────────────────────────────────────────────── */}
        {page.tax && (
          <section aria-labelledby="tax-title" className={section}>
            <h2 id="tax-title" className={h2}>
              {page.tax.heading}
            </h2>
            <p className="mt-4 max-w-[68ch] text-[15.5px] leading-[1.65] text-[var(--color-body)]">
              {page.tax.intro}
            </p>
            <ul className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3">
              {page.tax.rows.map((row) => {
                const addon = row.addon ? addons.get(row.addon) : undefined;
                return (
                  <li key={row.short + row.name} className={card}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[18px] font-extrabold tracking-[-0.02em] text-[var(--color-ink)]">
                        {row.short}
                      </span>
                      {addon ? (
                        <StatusBadge status={addon.status} />
                      ) : row.ours ? (
                        <ToneBadge tone={row.ours.tone} label={row.ours.label} />
                      ) : (
                        <ToneBadge tone="no" label="Not available yet" />
                      )}
                    </div>
                    <p className="mt-1 text-[13px] font-semibold text-[var(--color-muted)]">
                      {row.name}
                    </p>
                    <p className="mt-3 text-[14.5px] leading-[1.55] text-[var(--color-ink)]">
                      {row.covers}
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-body)]">
                      {row.note}
                    </p>
                  </li>
                );
              })}
            </ul>
            {page.tax.note && (
              <p className="mt-5 max-w-[78ch] rounded-[14px] bg-[var(--color-surface)] px-4 py-3 text-[14px] leading-[1.6] text-[var(--color-ink-3)]">
                {page.tax.note}
              </p>
            )}
          </section>
        )}

        {/* ── Payments and add-ons ─────────────────────────────── */}
        {page.blocks?.map((block) => {
          const rows = block.addons
            .map((slug) => addons.get(slug))
            .filter((a): a is Addon => Boolean(a));
          return (
            <section key={block.id} aria-labelledby={`${block.id}-title`} className={section}>
              <h2 id={`${block.id}-title`} className={h2}>
                {block.heading}
              </h2>
              <p className="mt-4 max-w-[68ch] text-[15.5px] leading-[1.65] text-[var(--color-body)]">
                {block.intro}
              </p>
              {block.marks && (
                <BrandMarks ids={block.marks} label="Ways to get paid" className="mt-5" />
              )}
              <div className={`mt-6 grid gap-3 ${rows.length > 0 ? "lg:grid-cols-2" : ""}`}>
                <div className={card}>
                  <h3 className="text-[16px] font-bold text-[var(--color-ink)]">Works today</h3>
                  <TickList items={block.now} />
                </div>
                {rows.length > 0 && (
                  <div className={card}>
                    <h3 className="text-[16px] font-bold text-[var(--color-ink)]">Add-ons</h3>
                    <ul className="mt-3 divide-y divide-[var(--color-line-2)]">
                      {rows.map((a) => (
                        <li
                          key={a.slug}
                          className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3"
                        >
                          <Link
                            href={`/extensions/${a.slug}`}
                            className="min-w-0 text-[14.5px] font-semibold text-[var(--color-ink)] underline-offset-2 hover:underline"
                          >
                            {a.name}
                          </Link>
                          <StatusBadge status={a.status} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          );
        })}

        {/* ── How the trade works here ─────────────────────────── */}
        {page.sections.map((s) => (
          <section
            key={s.id}
            aria-labelledby={`${s.id}-title`}
            className={`${section} max-w-[860px]`}
          >
            <h2 id={`${s.id}-title`} className={h2}>
              {s.heading}
            </h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="mt-4 text-[15.5px] leading-[1.7] text-[var(--color-body)]">
                {p}
              </p>
            ))}
            {s.marks && <BrandMarks ids={s.marks.ids} label={s.marks.label} className="mt-5" />}
            {s.bullets && <TickList items={s.bullets} />}
          </section>
        ))}

        {/* ── Not built yet ────────────────────────────────────── */}
        <section aria-labelledby="not-yet-title" className={`${section} max-w-[860px]`}>
          <h2 id="not-yet-title" className={h2}>
            {page.notYet.heading}
          </h2>
          {page.notYet.intro && (
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--color-body)]">
              {page.notYet.intro}
            </p>
          )}
          <ul className="mt-5 flex flex-col gap-[10px]">
            {page.notYet.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-[10px] text-[14.5px] leading-[1.55] text-[var(--color-ink)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-[8px] h-[6px] w-[6px] flex-none rounded-full bg-[#8A8F98]"
                />
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────── */}
        <section
          aria-labelledby="faq-title"
          className="mx-auto mt-[clamp(64px,9vw,112px)] max-w-[860px]"
        >
          <h2 id="faq-title" className={`${h2} text-center`}>
            Questions from {page.label.toLowerCase()} in {placeName}
          </h2>
          <div className="mt-8 flex flex-col gap-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-[16px] border border-[var(--color-line-2)] bg-white open:shadow-[var(--shadow-card)]"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[15.5px] font-semibold text-[var(--color-ink)] [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-[20px] leading-none text-[var(--color-muted)] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-4 text-[14.5px] leading-[1.65] text-[var(--color-body)]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Sources ──────────────────────────────────────────── */}
        {page.sources && page.sources.length > 0 && (
          <section
            aria-labelledby="sources-title"
            className="mx-auto mt-[clamp(48px,7vw,80px)] max-w-[860px]"
          >
            <h2 id="sources-title" className="text-[18px] font-bold text-[var(--color-ink)]">
              Sources
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[var(--color-body)]">
              Rules on this page come from the authority&apos;s own pages
              {page.checked ? (
                <>
                  , read <time dateTime={page.checked.iso}>{page.checked.label}</time>
                </>
              ) : null}
              . Rules change, so check with the authority or your adviser before you rely on them.
            </p>
            <ol className="mt-3 flex list-decimal flex-col gap-2 ps-5 text-[14px] leading-[1.55] text-[var(--color-body)]">
              {page.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-words text-[var(--color-brand)] underline-offset-2 hover:underline"
                  >
                    {s.label}
                  </a>{" "}
                  <span className="text-[var(--color-muted)]">({s.publisher})</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* ── More pages ───────────────────────────────────────── */}
        <nav
          aria-label="More pages for Pakistan"
          className="mx-auto mt-[clamp(48px,7vw,80px)] max-w-[860px] text-center"
        >
          <h2 className="text-[15px] font-semibold text-[var(--color-muted)]">
            Other businesses in {placeName}
          </h2>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {siblings.map((s) => (
              <li key={s.slug}>
                <Link href={industryPath(s)} className={pill}>
                  {s.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={locationPath(page.place)} className={pill}>
                All of {placeName}
              </Link>
            </li>
          </ul>
          {page.cities.length > 0 && (
            <>
              <h2 className="mt-8 text-[15px] font-semibold text-[var(--color-muted)]">
                In your city
              </h2>
              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {page.cities.map((slug) => {
                  const city = getLocation(slug);
                  if (!city) return null;
                  return (
                    <li key={slug}>
                      <Link href={locationPath(slug)} className={pill}>
                        {city.label.en}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </nav>
      </div>

      <RelatedGuides path={path} locale={locale} />

      {/* ── Final CTA ──────────────────────────────────────────── */}
      <section className="px-[clamp(12px,3vw,24px)] pb-[clamp(56px,8vw,96px)] pt-[clamp(56px,8vw,96px)]">
        <CtaPanel>
          <h2 className="relative mx-auto max-w-[22ch] text-[clamp(26px,3.6vw,44px)] font-extrabold tracking-[-0.03em] text-balance">
            {page.cta.headline}
          </h2>
          <p className="relative mx-auto mt-4 max-w-[48ch] text-[16px] leading-[1.6] text-[var(--color-on-dark-2)]">
            {page.cta.sub}
          </p>
          <div
            className="relative mt-8 flex flex-wrap justify-center gap-[12px]"
            data-track={`${track}_final`}
          >
            <Link
              href="/book-demo"
              className="inline-flex items-center rounded-full bg-[var(--color-mint)] px-7 py-[14px] text-[15.5px] font-bold text-[#0A0A0A]"
            >
              Book a free demo
            </Link>
            {legal.whatsappUrl && (
              <a
                href={whatsappLink(waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-white/30 px-7 py-[14px] text-[15.5px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Ask on WhatsApp
              </a>
            )}
          </div>
        </CtaPanel>
      </section>
    </div>
  );
}
