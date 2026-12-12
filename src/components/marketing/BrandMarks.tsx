import Image from "next/image";
import { Banknote, CreditCard, Landmark, type LucideIcon } from "lucide-react";

/**
 * A row of small chips that show the real logo of each brand a sentence
 * names: the ways to get paid, where to share the order link, what the tills
 * run on. Generic things (cash, a card machine, a bank) get a line icon.
 *
 * Logos live in public/icons; where each one came from is in
 * public/icons/sources.json. A logo only says "this works with", never that
 * we are partners, so only list what works today.
 */

type Mark =
  | { label: string; src: string; wordmark?: boolean; width: number; height: number }
  | { label: string; icon: LucideIcon };

const MARKS = {
  cash: { label: "Cash", icon: Banknote },
  card: { label: "Card machine", icon: CreditCard },
  bank: { label: "Bank transfer", icon: Landmark },
  raast: { label: "Raast", src: "/icons/brand-raast.png", width: 120, height: 130 },
  jazzcash: {
    label: "JazzCash",
    src: "/icons/brand-jazzcash.svg",
    width: 847,
    height: 664,
  },
  easypaisa: {
    label: "Easypaisa",
    src: "/icons/brand-easypaisa.png",
    wordmark: true,
    width: 232,
    height: 65,
  },
  whatsapp: { label: "WhatsApp", src: "/icons/brand-whatsapp.svg", width: 24, height: 24 },
  instagram: { label: "Instagram", src: "/icons/brand-instagram.svg", width: 24, height: 24 },
  facebook: { label: "Facebook", src: "/icons/brand-facebook.svg", width: 24, height: 24 },
  windows: { label: "Windows", src: "/icons/brand-windows.svg", width: 24, height: 24 },
  mac: { label: "Mac", src: "/icons/brand-apple.svg", width: 24, height: 24 },
  android: { label: "Android", src: "/icons/brand-android.svg", width: 24, height: 24 },
} satisfies Record<string, Mark>;

export type BrandMarkId = keyof typeof MARKS;

const LOGO_HEIGHT = 20;
const WORDMARK_HEIGHT = 22;

export function BrandMarks({
  ids,
  label,
  className = "",
}: {
  ids: readonly BrandMarkId[];
  /** What the row means, for screen readers: "Ways to get paid". */
  label: string;
  className?: string;
}) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {ids.map((id) => {
        const mark: Mark = MARKS[id];
        return (
          <li
            key={id}
            className="inline-flex h-[38px] items-center gap-[8px] rounded-full border border-[var(--color-line-2)] bg-white px-[13px] text-[13.5px] font-semibold text-[var(--color-ink)]"
          >
            {"icon" in mark ? (
              <>
                <mark.icon
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.8}
                  className="flex-none text-[var(--color-ink-3)]"
                />
                {mark.label}
              </>
            ) : mark.wordmark ? (
              <Image
                src={mark.src}
                alt={mark.label}
                width={Math.round((mark.width / mark.height) * WORDMARK_HEIGHT)}
                height={WORDMARK_HEIGHT}
                unoptimized
                className="block h-[22px] w-auto"
              />
            ) : (
              <>
                <Image
                  src={mark.src}
                  alt=""
                  aria-hidden="true"
                  width={Math.round((mark.width / mark.height) * LOGO_HEIGHT)}
                  height={LOGO_HEIGHT}
                  unoptimized
                  className="block h-[20px] w-auto flex-none"
                />
                {mark.label}
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}
