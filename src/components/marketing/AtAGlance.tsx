import { brand } from "@/lib/config/brand";
import { legal } from "@/lib/config/site";

/**
 * "Tajir Point at a glance" on the About page (SEO plan TP-601, 19 Dec 2026):
 * stable, quotable company facts in one place, so search engines and AI
 * answers describe the company the same way every time. Only facts already
 * published elsewhere (brand.ts, legal pages); only our own build.
 * English on every locale: these are names and numbers, not prose.
 */
export function AtAGlance() {
  if (!brand.isOwnBrand) return null;
  const founded = brand.founded
    ? new Date(`${brand.founded}-01T00:00:00Z`).toLocaleDateString("en-GB", {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";
  const rows: Array<[string, string]> = [
    [
      "What it is",
      "Point-of-sale and back-office software for shops, restaurants, pharmacies and distributors",
    ],
    ["Company", brand.legalName],
    ...(brand.companyNumber
      ? ([["Company number", `${brand.companyRegistry} ${brand.companyNumber}`]] as Array<
          [string, string]
        >)
      : []),
    ...(brand.psebRegistration
      ? ([["PSEB", `Registered IT company, ${brand.psebRegistration}`]] as Array<[string, string]>)
      : []),
    ...(founded ? ([["Founded", founded]] as Array<[string, string]>) : []),
    ...(brand.founderName ? ([["Founder", brand.founderName]] as Array<[string, string]>) : []),
    ["Based in", [legal.city, legal.country].filter(Boolean).join(", ")],
    ["Runs on", "Web browser, Windows and Mac desktop app, Android"],
    ["Languages", "English, Urdu, Arabic"],
    ["Works offline", "Yes: sales keep going without internet and sync later"],
    ["Free trial", "14 days"],
    ["Contact", [legal.email, legal.whatsappDisplay].filter(Boolean).join(" · ")],
  ];
  return (
    <section
      lang="en"
      dir="ltr"
      aria-labelledby="at-a-glance-title"
      className="px-4 pb-[clamp(48px,7vw,80px)] sm:px-7 md:px-10"
    >
      <div className="mx-auto max-w-[900px] rounded-[20px] border border-[var(--color-line-2)] bg-[var(--color-bg-2)] p-5 sm:p-8">
        <h2
          id="at-a-glance-title"
          className="text-[clamp(22px,2.8vw,30px)] font-bold tracking-[-0.03em] text-[var(--color-ink)]"
        >
          {brand.name} at a glance
        </h2>
        <dl className="mt-5 divide-y divide-[var(--color-line-2)] text-[15px] leading-[1.55]">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-3 sm:grid-cols-[190px_1fr] sm:gap-6">
              <dt className="font-semibold text-[var(--color-ink)]">{k}</dt>
              <dd className="text-[var(--color-body)]">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
