import type {
  Organization,
  WebSite,
  SoftwareApplication,
  BreadcrumbList,
  FAQPage,
  WebPage,
  WithContext,
} from "schema-dts";
import { legal, siteConfig, socialProfiles } from "@/lib/config/site";
import { brand } from "@/lib/config/brand";
import { isContactSalesPlan, isFreePlan, type MarketingPlan } from "@/lib/api/plans";
import { canonicalUrl } from "@/lib/seo/metadata";
import { routing } from "@/i18n/routing";
import { authorPath } from "@/content/guides/author";

/* eslint-disable @typescript-eslint/no-explicit-any */

/** Stable entity ids, so every page's markup points at the same Organization and WebSite. */
export const ORG_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;
export const SOFTWARE_ID = `${siteConfig.url}/#software`;
export const FOUNDER_ID = `${siteConfig.url}/about#founder`;

/** Language names for `availableLanguage`, kept to the languages this build has. */
const LANGUAGE_CODES: Record<string, string> = { English: "en", Urdu: "ur", Arabic: "ar" };
function spoken(names: string[]): string[] {
  return names.filter((n) => (routing.locales as readonly string[]).includes(LANGUAGE_CODES[n]!));
}

export function organizationSchema(): WithContext<Organization> {
  const sameAs = socialProfiles();
  // No WhatsApp line (another brand's build): no telephone, never an empty one.
  const phone = legal.whatsappE164 ? { telephone: legal.whatsappE164 } : {};
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateNames],
    legalName: legal.operator,
    url: siteConfig.url,
    description: siteConfig.description,
    // City and country only — the operator publishes no street address, so
    // there is deliberately no LocalBusiness markup (it requires one).
    address: {
      "@type": "PostalAddress",
      ...(legal.city && { addressLocality: legal.city }),
      addressCountry: brand.country,
    } as any,
    email: legal.email,
    ...phone,
    ...(brand.companyNumber && {
      identifier: [
        {
          "@type": "PropertyValue",
          propertyID: brand.companyRegistry,
          value: brand.companyNumber,
        },
        ...(brand.psebRegistration
          ? [
              {
                "@type": "PropertyValue",
                propertyID: "PSEB registration",
                value: brand.psebRegistration,
              },
            ]
          : []),
      ] as any,
    }),
    // A raster logo: Google's logo guidelines want at least 112×112 and
    // not every consumer of this markup renders SVG.
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}${siteConfig.logo}`,
      width: 512,
      height: 512,
    } as any,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    // Only profiles configured in the environment (see siteConfig.social).
    ...(sameAs.length && { sameAs }),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        ...phone,
        email: legal.email,
        url: `${siteConfig.url}/contact`,
        availableLanguage: spoken(["English", "Urdu", "Arabic"]),
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        ...phone,
        email: legal.email,
        url: `${siteConfig.url}/contact`,
        availableLanguage: spoken(["English", "Urdu"]),
      },
    ] as any,
    // The product is sold generally; naming three countries told search
    // engines it was unavailable everywhere else.
    areaServed: { "@type": "Place", name: "Worldwide" } as any,
    ...(brand.founded && { foundingDate: brand.founded }),
    ...(brand.founderName && { founder: founderSchema() as any }),
  };
}

/** The founder as a Person: the Organization's `founder` and the guides' author. */
export function founderSchema(): Record<string, unknown> | null {
  if (!brand.founderName) return null;
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: brand.founderName,
    jobTitle: `${brand.founderTitle}, ${siteConfig.name}`,
    // The author page lists every post they wrote (blog, 19 Dec 2026). The
    // @id stays on /about#founder so the entity keeps one stable id.
    url: `${siteConfig.url}${authorPath() ?? "/about"}`,
    worksFor: { "@id": ORG_ID },
    ...(brand.founderProfiles.length && { sameAs: brand.founderProfiles }),
  };
}

/**
 * One WebSite entity for the whole multilingual site. Pages in every locale
 * emit the same @id, so it carries every language; per-page language belongs
 * on page-level nodes (Article, WebPage).
 */
export function websiteSchema(): WithContext<WebSite> {
  // No SearchAction: the site has no search page, and a SearchAction that
  // points at a 404 earns a Search Console warning instead of a sitelinks box.
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    alternateName: [...siteConfig.alternateNames],
    url: siteConfig.url,
    inLanguage: [...routing.locales],
    publisher: { "@id": ORG_ID } as any,
  };
}

/**
 * The product, with one Offer per tier the pricing section actually renders.
 *
 * Built from the same `getPricing()` rows the cards are built from, because a
 * hardcoded copy is how this got to where it was: the markup advertised
 * "PKR 4,500" and "PKR 12,000" long after the catalogue moved to $19 and $49,
 * and listed FBR/ZATCA compliance, a kitchen display and SSO — one stubbed,
 * one not plan-gated, one not built. Structured data that contradicts the page
 * is worse than none: Google's own guideline is that it must represent the
 * visible content, and a wrong price is the kind that ends up in a search
 * result.
 *
 * Deriving it also means a tier withheld for want of a payment gateway is
 * absent here too, automatically — `visible_plans` decides once, on the
 * server, and the cards and the markup both follow.
 *
 * Google's Rich Results Test reports "1 valid item detected" with three
 * NON-CRITICAL notices. All three are deliberate, so please do not "fix" them
 * by deleting information:
 *
 *  1. Missing `aggregateRating`. We have no reviews. This is what makes the
 *     page ineligible for the Software App rich result, and that is the
 *     correct outcome — the only way to qualify is to invent ratings, which is
 *     both a policy violation and a lie. Add it when real reviews exist.
 *  2. Invalid object type for `priceSpecification`. Google accepts a plain
 *     `PriceSpecification` here and rejects `UnitPriceSpecification` (tested
 *     both). But the plain type has no `unitCode`, so it can only repeat the
 *     number already on the offer — it buys a clean report and says nothing.
 *     The subclass is what carries "per month", and a bare `price: 19` reads
 *     as a one-time charge, which is precisely the ambiguity that let four
 *     extensions ship at PKR amounts wearing a dollar sign. Google ignores
 *     the field; every other consumer reads it. Worth one optional notice.
 *  3. "Either price or priceSpecification should be specified" on the
 *     contact-sales tier. It genuinely has no price, and schema.org has no
 *     way to say "price on application". Inventing a number would be worse.
 */
export function softwareApplicationSchema(
  plans?: MarketingPlan[] | null
): WithContext<SoftwareApplication> {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: siteConfig.name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Point of sale (POS) software",
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    // Web (any browser), the Windows desktop app and Android — what the
    // Platforms section and the FAQ say. No iOS or Linux app is published.
    operatingSystem: "Web, Windows, Android",
    publisher: { "@id": ORG_ID } as any,
    inLanguage: [...routing.locales],
    // A plan sold by rupee invoice only has no one dollar price to publish.
    offers: (plans ?? [])
      .filter((plan) => plan.card_checkout !== false)
      .map((plan) => planOffer(plan)) as any,
  };
}

/** One tier as an Offer. Prices are per month, in the plan's own currency. */
function planOffer(plan: MarketingPlan) {
  // The free plan and the contact-sales tier are both unpriced; `tier` tells
  // them apart (see isFreePlan). The free plan is an Offer at price 0.
  const isFree = isFreePlan(plan);
  const isContactSales = isContactSalesPlan(plan);

  const offer: Record<string, unknown> = {
    "@type": "Offer",
    name: plan.name,
    description: plan.tagline,
    availability: "https://schema.org/InStock",
    // A contact-sales tier is a conversation; everything else is on the
    // pricing page, which is the page this markup describes.
    url: isContactSales ? `${siteConfig.url}/contact` : `${siteConfig.url}/pricing`,
  };

  // An offer with no price is an incomplete offer, but inventing one for a
  // "contact us" tier would be worse than omitting it. schema.org has no way
  // to say "price on application", so the tier is listed without an amount.
  if (!isContactSales) {
    const amount = isFree ? "0" : plan.price_amount;
    offer.price = amount;
    offer.priceCurrency = plan.currency_code;
    // The free plan (the free month, free for its first 30 days) is an Offer at 0
    // with no billing period; its description carries the time limit.
    if (!isFree)
      offer.priceSpecification = {
        "@type": "UnitPriceSpecification",
        price: amount,
        priceCurrency: plan.currency_code,
        // Every published price on the page is a monthly one.
        unitCode: "MON",
        unitText: "month",
      };
  }

  return offer;
}

export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(
  questions: Array<{ question: string; answer: string }>
): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}

/**
 * A business-type page (/business/restaurants…) as a WebPage about the one
 * product (`#software`), not a product of its own: as separate
 * SoftwareApplication nodes the 12 pages read as 36 different products, each
 * without an @id (SEO audit 4 Nov 2026). The offers live on `#software`.
 */
export function verticalSoftwareSchema({
  name,
  applicationSubCategory,
  description,
  path,
  features,
  locale,
}: {
  name: string;
  applicationSubCategory: string;
  description: string;
  path: string;
  features: string[];
  locale: string;
}): WithContext<WebPage> {
  const url = `${siteConfig.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: `${name} — ${siteConfig.name}`,
    description,
    inLanguage: locale,
    image: `${siteConfig.url}/og/business-${path.split("/").pop()}.png`,
    isPartOf: { "@id": WEBSITE_ID } as any,
    about: { "@id": SOFTWARE_ID } as any,
    audience: { "@type": "BusinessAudience", audienceType: applicationSubCategory } as any,
    mainEntity: { "@id": SOFTWARE_ID, featureList: features.join(", ") } as any,
  };
}

/**
 * BreadcrumbList for a page, Home first, with canonical URLs (an untranslated
 * page's /ur copy names the English URLs it canonicalises to).
 * `trail` is [name, path] pairs below Home, ending with the page itself.
 */
export function pageBreadcrumbs(
  locale: string,
  trail: ReadonlyArray<readonly [string, string]>
): WithContext<BreadcrumbList> {
  return breadcrumbSchema([
    { name: "Home", url: canonicalUrl("/", locale) },
    ...trail.map(([name, path]) => ({ name, url: canonicalUrl(path, locale) })),
  ]);
}
