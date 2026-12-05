import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PillBadge } from "@/components/design/primitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhiteLabelForm } from "@/components/marketing/white-label/WhiteLabelForm";
import { legal, whatsappLink } from "@/lib/config/site";
import { assertPageShown } from "@/lib/config/pages";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, pageBreadcrumbs } from "@/lib/seo/schemas";
import { BRAND_NAME } from "@/lib/config/brand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: "White Label Restaurant Ordering and POS Platform",
    description: `Run ${BRAND_NAME} under your own brand: your own ordering website on your domain, your logo on receipts and emails, or your own ordering platform for many businesses. Book a meeting.`,
    path: "/white-label",
    locale,
  });
}

/* Copy. Honest by rule (owner, 5 Dec 2026): only what is live today, no
   public price (white label is priced in a meeting), and no client names
   until each client agrees. The branded customer app joins this page once
   the app factory is released. */

type Offer = { id: string; title: string; who: string; points: string[] };

const OFFERS: Offer[] = [
  {
    id: "restaurant",
    title: "Your restaurant, your brand",
    who: "For restaurants, chains and franchises",
    points: [
      "Your own ordering website, on your own domain",
      "Your name and logo on receipts, kitchen slips and customer emails",
      "Rewards, coupons and offers for your regular customers",
      "Delivery, pickup and table orders, with no commission per order",
      `The full ${BRAND_NAME} system behind it: till, kitchen screen, Order Desk and reports`,
    ],
  },
  {
    id: "platform",
    title: "Your platform, our technology",
    who: "For delivery companies, agencies, resellers and franchise owners",
    points: [
      "Your name, logo and colours on the website, till, Order Desk, driver app and owner app",
      "Your own server and your own admin, to sign up and support your businesses",
      "Your own plans and prices, billed to your businesses by you",
      "Ordering websites for every business you sign, on their own domains",
      "We host it, update it and back it up. You run the business.",
    ],
  },
];

const SEES: string[] = [
  "The ordering website: your logo, your colours, your domain",
  "Receipts and kitchen slips with your name",
  "Order and delivery emails sent in your name",
  "The order tracking page their customers open",
];

const STEPS: Array<[string, string]> = [
  ["Book a meeting", "Tell us about your brand, your outlets and what you want to offer."],
  ["We agree the setup and price", "One clear quote for setup and the monthly fee."],
  ["We build it", "Your logo, colours and domain, and your menus loaded for you."],
  ["You check it and go live", "You try everything on a live preview first, then we switch it on."],
];

const INCLUDED: string[] = [
  "Hosting, updates and daily backups",
  "Menu and data set-up, done by our team",
  "Support from our team when something goes wrong",
  "New features as we release them",
];

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: "How much does white label cost?",
    a: "It depends on your setup: how many outlets or businesses, which apps and which domains. We agree one clear price with you in a meeting. Message us or book a meeting with the form above.",
  },
  {
    q: "Who owns the customers and the orders?",
    a: "You do. Your customers and your orders belong to your business, and you can export them.",
  },
  {
    q: "Do I need my own domain?",
    a: "It is best to have one, for example order.yourbrand.com. If you do not have one yet, we help you set it up.",
  },
  {
    q: `Can I resell ${BRAND_NAME} under its own name instead?`,
    a: "Yes. That is our partner programme, for resellers and setup partners who sell our system as it is.",
  },
];

export default async function WhiteLabelPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  assertPageShown("/white-label");

  return (
    <div lang="en" dir="ltr">
      <JsonLd schema={pageBreadcrumbs(locale, [["White label", "/white-label"]])} />
      <JsonLd schema={faqSchema(FAQS.map(({ q, a }) => ({ question: q, answer: a })))} />

      <section className="relative px-[clamp(16px,4vw,40px)] pb-[clamp(48px,7vw,80px)] pt-[clamp(36px,7vw,90px)]">
        <div className="relative mx-auto grid max-w-[1160px] items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-[clamp(32px,5vw,72px)] lg:gap-y-0">
          <div className="lg:col-start-1 lg:row-start-1">
            <PillBadge>White label</PillBadge>
            <h1 className="mt-6 text-[clamp(34px,4.8vw,58px)] font-extrabold leading-[1.04] tracking-[-0.04em] text-balance">
              Your brand. <span className="text-[var(--color-mint-2)]">Our technology.</span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-[16.5px] leading-[1.65] text-[var(--color-body)]">
              Give your customers your own ordering website, or launch your own ordering platform
              for many businesses. We build it, host it and keep it running. You keep your name in
              front of your customers.
            </p>
          </div>

          <div
            id="enquiry"
            className="min-w-0 scroll-mt-[96px] rounded-[24px] border border-[var(--color-line-2)] bg-white p-[clamp(18px,3.4vw,36px)] shadow-[var(--shadow-card)] lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <h2 className="text-[20px] font-bold tracking-[-0.02em]">Book a white-label meeting</h2>
            <p className="mb-6 mt-1 text-[13.5px] text-[var(--color-muted)]">
              We reply within one working day. Fields marked{" "}
              <span className="text-[#B42318]">*</span> are required.
            </p>
            <WhiteLabelForm />
          </div>

          <div className="lg:col-start-1 lg:row-start-2 lg:mt-8">
            <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
              What your customers see
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {SEES.map((line) => (
                <CheckItem key={line}>{line}</CheckItem>
              ))}
            </ul>
            {legal.whatsappUrl && (
              <p className="mt-8 border-t border-[var(--color-line-2)] pt-6 text-[14px] text-[var(--color-body)]">
                Rather message us?{" "}
                <a
                  href={whatsappLink(`Hi ${BRAND_NAME}, I'd like to talk about white label.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="white_label_aside"
                  className="font-semibold text-[var(--color-mint-2)] underline underline-offset-2"
                >
                  WhatsApp us at <span dir="ltr">{legal.whatsappDisplay}</span>
                </a>
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-line-soft)] px-[clamp(16px,4vw,40px)] py-[clamp(48px,8vw,90px)]">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="text-[clamp(24px,3.2vw,36px)] font-bold leading-[1.15] tracking-[-0.03em] text-balance">
            Two ways to use white label
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {OFFERS.map((o) => (
              <div
                key={o.id}
                className={`min-w-0 rounded-[22px] p-[clamp(20px,3vw,32px)] ${
                  o.id === "platform"
                    ? "on-dark bg-[#0A0A0A] text-white"
                    : "border border-[var(--color-line-2)] bg-[var(--color-bg-2)]"
                }`}
              >
                <h3 className="text-[21px] font-extrabold tracking-[-0.02em]">{o.title}</h3>
                <p
                  className={`mt-1 text-[13.5px] ${o.id === "platform" ? "text-[#8A8F98]" : "text-[var(--color-muted)]"}`}
                >
                  {o.who}
                </p>
                <ul className="mt-5 flex flex-col gap-3">
                  {o.points.map((p) => (
                    <CheckItem key={p} dark={o.id === "platform"}>
                      {p}
                    </CheckItem>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2 className="mt-[clamp(40px,6vw,64px)] text-[clamp(24px,3.2vw,36px)] font-bold leading-[1.15] tracking-[-0.03em] text-balance">
            How it works
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([title, body], i) => (
              <li
                key={title}
                className="min-w-0 rounded-[20px] border border-[var(--color-line-2)] bg-[var(--color-bg-2)] p-5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-mint-soft)] text-[14px] font-bold text-[var(--color-ink)]">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-[16px] font-bold text-[var(--color-ink)]">{title}</h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--color-body)]">{body}</p>
              </li>
            ))}
          </ol>

          <h2 className="mt-[clamp(40px,6vw,64px)] text-[clamp(24px,3.2vw,36px)] font-bold leading-[1.15] tracking-[-0.03em] text-balance">
            What is included
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {INCLUDED.map((line) => (
              <CheckItem key={line}>{line}</CheckItem>
            ))}
          </ul>

          <h2 className="mt-[clamp(40px,6vw,64px)] text-[clamp(24px,3.2vw,36px)] font-bold leading-[1.15] tracking-[-0.03em] text-balance">
            Questions
          </h2>
          <div className="mt-6 flex flex-col gap-3">
            {FAQS.map(({ q, a }) => (
              <details
                key={q}
                className="group rounded-[16px] border border-[var(--color-line-2)] bg-[var(--color-bg-2)] p-5"
              >
                <summary className="cursor-pointer list-none text-[16px] font-semibold text-[var(--color-ink)]">
                  {q}
                </summary>
                <p className="mt-3 text-[15px] leading-[1.65] text-[var(--color-body)]">{a}</p>
              </details>
            ))}
          </div>

          <div className="mt-[clamp(40px,6vw,64px)] flex flex-wrap items-center gap-3 rounded-[22px] bg-[var(--color-surface)] p-[clamp(20px,3vw,32px)]">
            <p className="me-auto text-[16px] font-semibold text-[var(--color-ink)]">
              Want to sell {BRAND_NAME} under its own name and earn commission?
            </p>
            <Link
              href="/partners"
              className="rounded-full border border-[var(--color-line-3)] px-5 py-3 text-[14px] font-semibold transition-colors duration-200 hover:bg-white"
            >
              See the partner programme
            </Link>
            <a
              href="#enquiry"
              className="rounded-full bg-[var(--color-mint)] px-5 py-3 text-[14px] font-bold text-[#0A0A0A] transition-transform duration-200 hover:-translate-y-[2px]"
            >
              Book a white-label meeting
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function CheckItem({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${dark ? "bg-white/[0.1]" : "bg-[var(--color-mint-soft)]"}`}
      >
        <Check
          size={14}
          color={dark ? "var(--color-mint)" : "var(--color-mint-2)"}
          strokeWidth={2.6}
          aria-hidden="true"
        />
      </span>
      <span
        className={`text-[15px] leading-[1.55] ${dark ? "text-[#D6D9DF]" : "text-[var(--color-body)]"}`}
      >
        {children}
      </span>
    </li>
  );
}
