import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/config/site";
import { Stroke } from "@/components/marketing/landing/Stroke";
import { HeroShowcase } from "@/components/marketing/landing/HeroShowcase";

/**
 * The homepage hero (owner review, 5 Dec 2026): one promise, two buttons and
 * one product picture. Restaurants lead, but the line names shops too, and the
 * live demo below still rotates restaurant → retail → laptop → mobile.
 *
 * "Free for 14 days · No card to start": owner's offer of 16 Dec 2026 (was 1 month from 5 Dec).
 * The backend free period (Plan.free_period_days on the free plan) must not be
 * shorter than this line: 30 days since tajirpos_backend tenancy 0081
 * (feat/free-month-2026-12-05), with the full platform and no plan step.
 */
export async function HomeHero() {
  const [t, locale] = await Promise.all([getTranslations("home.hero"), getLocale()]);

  return (
    <section className="on-dark relative flex flex-col overflow-hidden rounded-[26px] bg-[#0A0A0A] p-[clamp(18px,3.4vw,44px)] text-white">
      <div className="pointer-events-none absolute -bottom-[240px] -right-[180px] h-[680px] w-[680px] rounded-full border border-[rgba(0,210,122,.16)]" />
      <div className="pointer-events-none absolute -bottom-[170px] -right-[100px] h-[480px] w-[480px] rounded-full border border-white/[0.07]" />

      <div className="relative mx-auto max-w-[820px] text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] py-[6px] ps-[9px] pe-3 text-[12px] text-[#C9CDD6]">
          <span className="h-2 w-2 rounded-full bg-[var(--color-mint)]" />
          {t("badge")}
        </div>

        <h1 className="mt-[18px] text-[clamp(32px,4.8vw,62px)] font-extrabold leading-[1.06] tracking-[-0.045em] text-balance rtl:leading-[1.35] rtl:tracking-normal">
          {t("headline")} <span className="text-[var(--color-mint)]">{t("headlineAccent")}</span>
        </h1>

        <p className="mx-auto mt-4 max-w-[56ch] text-[16px] leading-[1.65] text-[#B5B9C2]">
          {t("sub")}
        </p>

        <div
          className="mt-[26px] flex flex-wrap items-center justify-center gap-[10px]"
          data-track="hero"
        >
          <a
            href={siteConfig.signupUrl}
            className="inline-flex items-center gap-[10px] whitespace-nowrap rounded-full bg-[var(--color-mint)] py-3 ps-[22px] pe-3 text-[15px] font-bold text-[#0A0A0A] transition-[transform,box-shadow] duration-[250ms] hover:-translate-y-[2px] hover:shadow-[0_14px_30px_rgba(0,210,122,.35)]"
          >
            {t("ctaPrimary")}
            <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-[#0A0A0A] text-[var(--color-mint)]">
              <Stroke name="arrowRight" size={14} width={2.2} />
            </span>
          </a>
          <Link
            href="/book-demo"
            className="whitespace-nowrap rounded-full border border-white/[0.22] px-[22px] py-3 text-[15px] font-semibold text-white transition-all duration-[250ms] hover:border-white/40 hover:bg-white/10"
          >
            {t("ctaSecondary")}
          </Link>
        </div>

        <p className="mt-[14px] text-[12.5px] text-[#8A8F98]">{t("freeNote")}</p>
      </div>

      {/* The live till + invoice (sample data). Phones skip it: the hero
          stays one screen tall there and the doors below come next. */}
      <div className="relative mx-auto mt-8 hidden w-full max-w-[1000px] md:block">
        <div className="mb-3 text-center text-[11px] font-medium tracking-wide text-[#B5B9C2] rtl:tracking-normal">
          {t("demoCaption")}
        </div>
        {/* English sample data: keep it left-to-right on /ur and /ar. */}
        <div
          lang={locale === "en" ? undefined : "en"}
          dir={locale === "en" ? undefined : "ltr"}
          className="md:max-h-[420px] md:overflow-hidden md:[mask-image:linear-gradient(#000_78%,transparent)]"
        >
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
