import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HomeHero } from "@/components/marketing/home/HomeHero";
import { CustomerProof } from "@/components/marketing/home/CustomerProof";
import { BusinessDoors } from "@/components/marketing/home/BusinessDoors";
import { Outcomes } from "@/components/marketing/home/Outcomes";
import { WhiteLabelBand } from "@/components/marketing/home/WhiteLabelBand";
import { HomePricing } from "@/components/marketing/home/HomePricing";
import { HomeFaq, HOME_FAQ_COUNT } from "@/components/marketing/home/HomeFaq";
import { HomeCta } from "@/components/marketing/home/HomeCta";
import { BelowFold } from "@/components/marketing/landing/BelowFold";
import { JsonLd } from "@/components/seo/JsonLd";
import { softwareApplicationSchema, faqSchema } from "@/lib/seo/schemas";
import { getPricing } from "@/lib/api/plans";
import { buildMetadata } from "@/lib/seo/metadata";
import { isPageShown } from "@/lib/config/pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "landing.meta" });
  return buildMetadata({
    title: t("title"),
    description: t("description"),
    path: "/",
    locale,
    absoluteTitle: true,
    keywords: [
      "Point of Sale",
      "POS System",
      "Restaurant POS",
      "Retail POS",
      "Wholesale POS",
      "Offline POS Software",
      "Kitchen Display System KDS",
      "Van Sales Software",
      "Customer Credit Ledger",
      "Inventory Management",
      "POS Tax Records",
    ],
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const faqT = await getTranslations({ locale, namespace: "home.faq" });
  const faqQuestions = Array.from({ length: HOME_FAQ_COUNT }, (_, i) => ({
    question: faqT(`items.${i}.q`),
    answer: faqT(`items.${i}.a`),
  }));

  // The same rows the pricing section renders (Next dedupes the fetch), so the
  // markup cannot claim a tier the cards do not show.
  const pricing = await getPricing();

  return (
    <>
      <JsonLd schema={[softwareApplicationSchema(pricing?.plans), faqSchema(faqQuestions)]} />

      {/* Owner review, 5 Dec 2026: eight sections, one promise, one action.
          Hero → one real customer → three doors (restaurants lead, shops,
          white label) → three outcomes → white label → prices → five
          questions → the same two buttons again. Feature lists, the
          extension catalogue and the full price table live on their own
          pages. `overflow-x: clip` keeps the hero circles from making a
          scroll container, so the sticky nav still works. */}
      <div
        id="top"
        className="mx-auto max-w-[1240px] px-[clamp(14px,3vw,24px)] pt-4"
        style={{ overflowX: "clip" }}
      >
        <HomeHero />
        <CustomerProof />
        <BelowFold size={1150} sizeLg={520}>
          <BusinessDoors />
        </BelowFold>
        <BelowFold size={820} sizeLg={380}>
          <Outcomes />
        </BelowFold>
        {/* A build that does not sell white label leaves the band out
            (pages.ts); no empty placeholder is reserved for it. */}
        {isPageShown("/white-label") && (
          <BelowFold size={1100} sizeLg={620}>
            <WhiteLabelBand />
          </BelowFold>
        )}
        <BelowFold size={1700} sizeLg={720}>
          <HomePricing />
        </BelowFold>
        <BelowFold size={820} sizeLg={540}>
          <HomeFaq />
        </BelowFold>
      </div>

      <BelowFold size={760} sizeLg={520}>
        <HomeCta />
      </BelowFold>
    </>
  );
}
