import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { CUSTOMERS_HUB, CUSTOMER_STORIES, storyPath } from "@/content/customers";
import { buildMetadata } from "@/lib/seo/metadata";
import { assertPageShown, isPageShown } from "@/lib/config/pages";
import { BRAND_NAME } from "@/lib/config/brand";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  // Left out of this build: no title or description (they name our brand).
  if (!isPageShown(CUSTOMERS_HUB.path)) return {};
  return buildMetadata({
    title: CUSTOMERS_HUB.seo.title,
    description: CUSTOMERS_HUB.seo.description,
    path: CUSTOMERS_HUB.path,
    locale,
    keywords: [...CUSTOMERS_HUB.seo.keywords],
  });
}

export default async function CustomersPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  assertPageShown(CUSTOMERS_HUB.path);

  return (
    <div lang={locale === "en" ? undefined : "en"} dir={locale === "en" ? undefined : "ltr"}>
      <Breadcrumbs items={[{ label: "Customers", href: CUSTOMERS_HUB.path }]} />
      <div className="mx-auto max-w-[1240px] px-[clamp(16px,3vw,24px)] pb-[clamp(64px,9vw,112px)]">
        <header className="max-w-[760px] pb-10 pt-[clamp(24px,4vw,44px)]">
          <span className="eyebrow">Customer stories</span>
          <h1 className="mt-4 text-[clamp(30px,4.6vw,50px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-balance">
            Real businesses running on {BRAND_NAME}.
          </h1>
          <p className="mt-5 text-[17px] leading-[1.65] text-[var(--color-body)]">
            What they set up, how their day works, and what is not set up yet. Every story is
            written with the business&apos;s permission, and we only publish numbers they agree to
            share.
          </p>
        </header>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-4">
          {CUSTOMER_STORIES.map((s) => (
            <li key={s.slug} className="min-w-0">
              <Link
                href={storyPath(s.slug)}
                className="block h-full rounded-[18px] border border-[var(--color-line-2)] bg-white p-[clamp(18px,2.6vw,28px)] shadow-[var(--shadow-card)] transition-[border-color,transform] duration-200 hover:-translate-y-[2px] hover:border-[var(--color-mint-line)]"
              >
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[var(--color-muted)]">
                  {s.kind} · {s.city}
                </span>
                <span className="mt-2 block text-[22px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                  {s.name}
                </span>
                <span className="mt-2 block text-[15px] leading-[1.6] text-[var(--color-body)]">
                  {s.summary}
                </span>
                <span className="mt-4 block text-[14px] font-semibold text-[var(--color-brand)]">
                  Read the story <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
