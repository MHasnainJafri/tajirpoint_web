import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/config/site";

const STEPS = [
  { id: "import", n: "1" },
  { id: "connect", n: "2" },
  { id: "staff", n: "3" },
  { id: "sell", n: "4" },
] as const;

/**
 * The closing call: the same two buttons as the hero, beside the four steps
 * to a first order. Like FinalCta it runs wider than the page grid.
 */
export function HomeCta() {
  const t = useTranslations("home.cta");
  return (
    <section className="mx-auto mt-[clamp(50px,7vw,90px)] max-w-[1400px] px-[clamp(10px,2vw,20px)]">
      <div className="on-dark relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] items-center gap-[clamp(24px,4vw,56px)] overflow-hidden rounded-[28px] bg-[#0A0A0A] px-[clamp(18px,4vw,60px)] py-[clamp(36px,6vw,80px)] text-white">
        <div className="pointer-events-none absolute -bottom-[200px] -left-[140px] h-[520px] w-[520px] rounded-full border border-[rgba(0,210,122,.16)]" />

        <div className="relative">
          <h2 className="max-w-[16ch] text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.1] tracking-[-0.04em] text-balance rtl:leading-[1.4] rtl:tracking-normal">
            {t("headline")}
          </h2>
          <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.65] text-[#B5B9C2]">{t("sub")}</p>
          <div className="mt-[26px] flex flex-wrap gap-[10px]" data-track="final_cta">
            <a
              href={siteConfig.signupUrl}
              className="whitespace-nowrap rounded-full bg-[var(--color-mint)] px-6 py-3 text-[14.5px] font-bold text-[#0A0A0A] transition-[transform,box-shadow] duration-[250ms] hover:-translate-y-[2px] hover:shadow-[0_14px_30px_rgba(0,210,122,.35)]"
            >
              {t("ctaPrimary")}
            </a>
            <Link
              href="/book-demo"
              className="whitespace-nowrap rounded-full border border-white/[0.22] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors duration-[250ms] hover:bg-white/10"
            >
              {t("ctaSecondary")}
            </Link>
          </div>
        </div>

        <ol className="relative flex flex-col gap-2">
          {STEPS.map((s) => (
            <li
              key={s.id}
              className="flex items-center gap-[14px] rounded-[14px] border border-white/[0.08] bg-white/[0.06] px-4 py-[14px]"
            >
              <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-[var(--color-mint)] font-[family-name:var(--font-mono)] text-[12px] font-semibold text-[#0A0A0A]">
                {s.n}
              </span>
              <div className="min-w-0">
                <div className="text-[14px] font-semibold">{t(`steps.${s.id}.title`)}</div>
                <div className="mt-px text-[12.5px] text-[#B5B9C2]">{t(`steps.${s.id}.sub`)}</div>
              </div>
              <span className="ms-auto whitespace-nowrap text-[11.5px] text-[#8A8F98]">
                {t(`steps.${s.id}.time`)}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
