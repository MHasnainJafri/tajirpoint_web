/**
 * Which paths have their body copy in Urdu and Arabic, without pulling in any
 * page content, so the header (a client component) can use it too.
 *
 * `TRANSLATED_STATIC_PATHS` is the source for `TRANSLATED_PATHS` in
 * lib/seo/metadata.ts (which adds every /business/<slug>). Add a path here the
 * day its body copy is translated.
 */
export const TRANSLATED_STATIC_PATHS: readonly string[] = [
  "/",
  "/pricing",
  "/extensions",
  // Business pages: Urdu + Arabic copy in src/content/i18n/businesses.{ur,ar}.ts.
  "/business",
  // Feature + lead pages: copy in src/content/i18n/{features,lead-pages}.
  "/features/billing",
  "/features/khata",
  "/features/inventory",
  "/features/accounting",
  "/features/e-invoicing",
  "/features/offline",
  "/features/van-sales",
  "/book-demo",
  "/get-a-call",
  "/contact",
  "/about",
];

/**
 * Guides with an Urdu copy in src/content/guides/i18n/ur (TP-608, 19 Dec 2026).
 * Urdu only: these have no Arabic copy, so /ar/guides/<slug> still goes to English.
 * Kept as plain slugs here so client components never import the guides.
 */
export const URDU_GUIDE_SLUGS: readonly string[] = [
  "digital-khata",
  "load-shedding-pos",
  "stock-counting",
];

/**
 * Languages (besides English) a page has body copy in when it is NOT one of
 * the fully translated pages above: today only the Urdu guides.
 */
export function partialLocales(path: string): readonly string[] {
  if (path.startsWith("/guides/") && URDU_GUIDE_SLUGS.includes(path.slice("/guides/".length))) {
    return ["ur"];
  }
  return [];
}

/** Page families whose generated pages are translated (business types, add-ons). */
const TRANSLATED_FAMILIES: readonly string[] = ["/business/", "/extensions/"];

const STATIC = new Set(TRANSLATED_STATIC_PATHS);

/**
 * Cheap check for menus: true when `path` is a translated page or belongs to a
 * translated family. `isTranslated` in metadata.ts is the exact check (it
 * knows which add-on slugs have translations); this one is for links.
 */
export function looksTranslated(path: string, locale?: string): boolean {
  if (STATIC.has(path) || TRANSLATED_FAMILIES.some((prefix) => path.startsWith(prefix)))
    return true;
  // A page translated into some languages only (the Urdu guides).
  return locale !== undefined && partialLocales(path).includes(locale);
}

/**
 * The locale a site link should point at from a `locale` page: the page's own
 * when the target is translated, else English, so a translated page never
 * links to an /ur/… or /ar/… copy whose canonical is the English page.
 */
export function linkLocale(href: string, locale: string): string {
  if (locale === "en" || !href.startsWith("/")) return locale;
  const path = href.split(/[?#]/)[0] || "/";
  return looksTranslated(path, locale) ? locale : "en";
}
