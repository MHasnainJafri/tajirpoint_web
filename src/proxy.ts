import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { hasLocale } from "./lib/seo/metadata";
import { COUNTRY_HOMES, REGION_COOKIE } from "./lib/seo/regions";
import { isPageShown } from "./lib/config/pages";

/**
 * Locale routing.
 *
 * Named `proxy.ts`, not `middleware.ts`: Next.js 16 deprecated the `middleware`
 * file convention in favour of `proxy` (the build warned on every run). The
 * `proxy` runtime is nodejs and is not configurable.
 *
 * Under `localePrefix: "as-needed"` this rewrites the bare path to the default
 * locale (`/pricing` → `/en/pricing` internally, URL unchanged) and lets
 * `/ur/*` and `/ar/*` through as the real URLs they now are.
 */
const intl = createMiddleware(routing);

const PREFIXED = /^\/(ur|ar)(\/.*)?$/;

/**
 * An Urdu or Arabic URL for a page with no Urdu or Arabic copy (a guide, a
 * comparison, a tool, the docs, the legal pages) 308s to the English page.
 * Rendered, it showed English text in a right-to-left shell under a second
 * URL, which Google filed as a duplicate of the English page.
 */
export default function proxy(request: NextRequest) {
  const geo = countryHome(request);
  if (geo) return geo;
  const match = PREFIXED.exec(request.nextUrl.pathname);
  if (match && (routing.locales as readonly string[]).includes(match[1]!)) {
    const path = (match[2] ?? "/").replace(/(.)\/$/, "$1");
    if (!hasLocale(path, match[1]!)) {
      const url = request.nextUrl.clone();
      url.pathname = path;
      return NextResponse.redirect(url, 308);
    }
  }
  return intl(request);
}

/**
 * Country home redirect (SEO plan 12 Dec 2026), OFF unless GEO_REDIRECT=on.
 *
 * Only the bare home page `/`, never a deep link; a 302 so nobody's browser
 * keeps it; the same rule for every visitor and bot (no user-agent checks:
 * Googlebot crawls from the US, so it sees `/` and finds /pk through hreflang
 * and the sitemap). A visitor who picked a region in the footer keeps it.
 * Cloudflare puts the visitor's country in `cf-ipcountry`.
 */
function countryHome(request: NextRequest): NextResponse | undefined {
  if (process.env.GEO_REDIRECT !== "on" || request.nextUrl.pathname !== "/") return undefined;
  if (request.cookies.get(REGION_COOKIE)?.value) return undefined;
  const country = request.headers.get("cf-ipcountry")?.toUpperCase();
  const home = country ? COUNTRY_HOMES[country] : undefined;
  // Only builds that have the market page (another brand's build has no /pk).
  if (!home || !isPageShown(home)) return undefined;
  // Behind Cloudflare and nginx the app itself sees http on [::1], so the
  // address is built from the public host. `cf-ipcountry` only exists on
  // requests through Cloudflare, which serves the site over https. The query
  // string (utm_* tags from ads) goes along.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return undefined;
  const res = NextResponse.redirect(`https://${host}${home}${request.nextUrl.search}`, 302);
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export const config = {
  // Skips Next internals, the API, and anything with a file extension. Paths
  // with a dot fall through to the app router, where the `[locale]` layout
  // 404s unknown locales — that guard is what stops `/anything.txt` rendering
  // the homepage with a 200.
  // NOTE the doubled backslash: this is a TS string, so `\\.` is what puts a
  // literal `\.` (an escaped dot) into the regex. A single `\.` here collapses
  // to `.` and the alternative becomes `.*..*`, which matches every non-empty
  // path — the lookahead then excludes the whole site from the proxy and every
  // bare path except `/` 404s.
  matcher: ["/((?!_next|_vercel|api|.*\\..*).*)"],
};
