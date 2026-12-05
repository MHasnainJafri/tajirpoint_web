import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { isPageShown } from "@/lib/config/pages";
import { Stroke } from "@/components/marketing/landing/Stroke";

const FACTS = ["website", "kitchen", "delivery"] as const;

/**
 * Proof straight under the hero: one real customer. Owner, 5 Dec 2026: only
 * Meer's Cafe may be named for now (Hey Orders brands wait for permission).
 * Meer's agreed to a story we write, with no numbers, so there is no quote
 * and no figure here: only what their live setup shows.
 *
 * Builds without our customer stories (pages.ts) leave the section out.
 */
export function CustomerProof() {
  const t = useTranslations("home.proof");
  if (!isPageShown("/customers")) return null;

  return (
    <section
      aria-labelledby="proof-title"
      className="mt-[14px] grid items-center gap-6 rounded-[26px] bg-[var(--color-surface)] p-[clamp(18px,3vw,36px)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
    >
      <div>
        <div className="eyebrow">{t("eyebrow")}</div>
        <h2
          id="proof-title"
          className="mt-3 text-[clamp(22px,2.6vw,32px)] font-extrabold leading-[1.15] tracking-[-0.03em] text-balance rtl:leading-[1.45] rtl:tracking-normal"
        >
          {t("title")}
        </h2>
        <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.65] text-[var(--color-body)]">
          {t("body")}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {FACTS.map((id) => (
            <li
              key={id}
              className="rounded-full bg-white px-3 py-[6px] text-[12.5px] font-semibold text-[var(--color-ink)]"
            >
              {t(`facts.${id}`)}
            </li>
          ))}
        </ul>
        <Link
          href="/customers/meers-cafe"
          className="mt-5 inline-flex items-center gap-2 text-[14px] font-bold underline-offset-4 hover:underline"
        >
          {t("link")}
          <Stroke name="arrowRight" size={15} width={2.2} />
        </Link>
      </div>
      <div className="overflow-hidden rounded-[18px] border border-[var(--color-line-2)] bg-white shadow-[var(--shadow-card)]">
        <Image
          src="/media/customers/meers-cafe/order-website.webp"
          alt={t("imageAlt")}
          width={1280}
          height={800}
          sizes="(min-width: 768px) 520px, 100vw"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
