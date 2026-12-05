import { useTranslations } from "next-intl";

/** How many questions messages `home.faq.items` holds (the page's FAQ JSON-LD reads the same). */
export const HOME_FAQ_COUNT = 5;

/**
 * Five questions buyers ask before they start. Plain <details>, so every
 * answer is in the server HTML and no script is needed to open one.
 */
export function HomeFaq() {
  const t = useTranslations("home.faq");
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-title"
      className="mt-[clamp(56px,8vw,100px)] scroll-mt-[86px] rounded-[26px] bg-[var(--color-surface)] p-[clamp(20px,4vw,52px)]"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <h2
            id="home-faq-title"
            className="text-[clamp(26px,3.4vw,40px)] font-bold leading-[1.12] tracking-[-0.035em] rtl:leading-[1.4] rtl:tracking-normal"
          >
            {t("headline")}
          </h2>
          <p className="mt-3 max-w-[38ch] text-[14.5px] leading-[1.65] text-[var(--color-body)]">
            {t("sub")}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {Array.from({ length: HOME_FAQ_COUNT }, (_, i) => (
            <details
              key={i}
              open={i === 0}
              className="group rounded-[16px] bg-white px-5 py-4 open:shadow-[var(--shadow-card)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15.5px] font-semibold text-[var(--color-ink)] [&::-webkit-details-marker]:hidden">
                {t(`items.${i}.q`)}
                <span
                  aria-hidden="true"
                  className="text-[20px] leading-none text-[var(--color-muted)] transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[var(--color-body)]">
                {t(`items.${i}.a`)}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
