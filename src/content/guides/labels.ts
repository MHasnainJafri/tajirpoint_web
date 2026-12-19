// Tiny on purpose: the nav is a client component, so it imports this file
// and never the guides themselves (which would ship every guide to the browser).

/**
 * "Blog" (was "Guides" until 19 Dec 2026) for the nav and footer, per locale. Kept here (not in
 * messages/*.json) so this lane does not touch the shared message files.
 */
type NavLabel = { title: string; sub: string };

const EN: NavLabel = { title: "Blog", sub: "Guides, how-tos and product news." };

const NAV_LABELS: Record<string, NavLabel> = {
  en: EN,
  ur: { title: "بلاگ", sub: "گائیڈز، رہنمائی اور نئی اپ ڈیٹس۔" },
  ar: { title: "المدونة", sub: "أدلة عملية وأخبار المنتج." },
};

export function guidesNavLabel(locale: string): NavLabel {
  return NAV_LABELS[locale] ?? EN;
}
