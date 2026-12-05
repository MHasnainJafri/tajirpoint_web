import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isPageShown } from "@/lib/config/pages";
import { Tick } from "@/components/marketing/landing/Stroke";

const OFFERS = [
  { id: "restaurant", points: ["domain", "logo", "rewards"] },
  { id: "platform", points: ["apps", "admin", "plans"] },
] as const;

/**
 * "Your brand. Our technology." — the white-label offer on the homepage
 * (owner review, 5 Dec 2026). Two offers, no public price: white-label
 * pricing is agreed in a meeting. Only what is live today is listed; the
 * branded customer app joins once the app factory is released.
 */
export function WhiteLabelBand() {
  const t = useTranslations("home.whiteLabel");
  if (!isPageShown("/white-label")) return null;

  return (
    <section
      aria-labelledby="white-label-title"
      className="on-dark relative mt-[clamp(56px,8vw,100px)] overflow-hidden rounded-[28px] bg-[#0A0A0A] px-[clamp(18px,4vw,56px)] py-[clamp(32px,5vw,64px)] text-white"
    >
      <div className="pointer-events-none absolute -right-[160px] -top-[160px] h-[460px] w-[460px] rounded-full border border-[rgba(0,210,122,.16)]" />

      <div className="relative max-w-[640px]">
        <div className="eyebrow text-[var(--color-mint)]">{t("eyebrow")}</div>
        <h2
          id="white-label-title"
          className="mt-3 text-[clamp(28px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance rtl:leading-[1.4] rtl:tracking-normal"
        >
          {t("headline")}
        </h2>
        <p className="mt-4 text-[15.5px] leading-[1.65] text-[#B5B9C2]">{t("sub")}</p>
      </div>

      <div className="relative mt-8 grid gap-[14px] md:grid-cols-2">
        {OFFERS.map((o) => (
          <div
            key={o.id}
            className="rounded-[20px] border border-white/[0.1] bg-white/[0.05] p-[clamp(18px,2.6vw,28px)]"
          >
            <h3 className="text-[20px] font-bold tracking-[-0.02em] rtl:tracking-normal">
              {t(`${o.id}.title`)}
            </h3>
            <p className="mt-1 text-[13px] text-[#8A8F98]">{t(`${o.id}.who`)}</p>
            <ul className="mt-4 flex flex-col gap-[10px]">
              {o.points.map((p) => (
                <li key={p} className="flex items-start gap-[10px] text-[14.5px] leading-[1.5]">
                  <span className="mt-px text-[var(--color-mint)]">
                    <Tick size={17} />
                  </span>
                  {t(`${o.id}.points.${p}`)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div
        className="relative mt-8 flex flex-wrap items-center gap-[10px]"
        data-track="white_label_band"
      >
        <Link
          href="/white-label"
          className="whitespace-nowrap rounded-full bg-[var(--color-mint)] px-6 py-3 text-[14.5px] font-bold text-[#0A0A0A] transition-transform duration-200 hover:-translate-y-[2px]"
        >
          {t("cta")}
        </Link>
        <Link
          href="/white-label#enquiry"
          className="whitespace-nowrap rounded-full border border-white/[0.22] px-6 py-3 text-[14.5px] font-semibold text-white transition-colors duration-200 hover:bg-white/10"
        >
          {t("ctaMeeting")}
        </Link>
        <p className="w-full text-[12.5px] text-[#8A8F98] sm:w-auto sm:ps-2">{t("note")}</p>
      </div>
    </section>
  );
}
