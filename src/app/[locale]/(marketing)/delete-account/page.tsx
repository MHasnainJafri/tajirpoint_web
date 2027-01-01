import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { MintButton, PillBadge } from "@/components/design/primitives";
import { buildMetadata } from "@/lib/seo/metadata";
import { brand, BRAND_APP_HOST, BRAND_EMAIL, BRAND_NAME } from "@/lib/config/brand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: "Delete Your Account",
    description: `How to delete your ${BRAND_NAME} account and data from any of our apps, in the app or by email: the steps, what is deleted, what is kept and when.`,
    path: "/delete-account",
    locale,
  });
}

const DELETION_EMAIL = `${BRAND_EMAIL}`;
const DELETION_SUBJECT = "Delete my account";
const MAILTO = `mailto:${DELETION_EMAIL}?subject=${encodeURIComponent(DELETION_SUBJECT)}`;

/** `ownOnly`: true of our own apps; another brand's build leaves it out. */
const shown = <T extends { ownOnly?: boolean }>(items: T[]) =>
  items.filter((item) => brand.isOwnBrand || !item.ownOnly);

const POS_APP = `${brand.playName} POS`;
const RIDER_APP = `${brand.playName} Rider`;
const STORE_APP = `${brand.playName} Store`;
const GO_APP = `${BRAND_NAME} Go`;
const DISTRIBUTION_APP = `${BRAND_NAME} Distribution`;

/**
 * Names exactly as on the Google Play listings: Google checks that this page
 * names every app. Add a new app here before it goes public.
 */
const APPS = shown([
  { name: POS_APP, who: "Shop owners and staff" },
  { name: `${brand.playName} Business`, who: "Shop owners and managers" },
  { name: `${brand.playName} Order Desk`, who: "Shop staff taking orders (“Order Desk”)" },
  { name: `${brand.playName} Waiter`, who: "Waiters taking orders at the table", ownOnly: true },
  { name: `${brand.playName} Kitchen`, who: "Kitchen staff preparing the orders", ownOnly: true },
  { name: `${brand.playName} Packer`, who: "Staff packing the orders", ownOnly: true },
  {
    name: `${brand.playName} Order Board`,
    who: "Shops showing order numbers to customers on a screen",
    ownOnly: true,
  },
  { name: RIDER_APP, who: "Delivery riders" },
  { name: STORE_APP, who: "Customers ordering from a shop" },
  { name: GO_APP, who: "Owners of small shops and their staff", ownOnly: true },
  {
    name: DISTRIBUTION_APP,
    who: "Businesses that deliver on routes, their office and delivery people",
    ownOnly: true,
  },
]);

/** Where each app keeps it. The words are the app's own menu names. */
const IN_APP: { name: string; steps: string[]; ownOnly?: boolean }[] = shown([
  { name: POS_APP, steps: ["Settings", "Delete account"], ownOnly: true },
  { name: RIDER_APP, steps: ["Me", "My profile", "Delete my account"], ownOnly: true },
  { name: STORE_APP, steps: ["Account", "Delete my account"] },
  { name: GO_APP, steps: ["Settings", "Delete account"], ownOnly: true },
  { name: DISTRIBUTION_APP, steps: ["Menu", "Settings", "Delete account"], ownOnly: true },
]);

export default async function DeleteAccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--color-bg)]">
      <div
        className="pointer-events-none absolute left-1/2 top-[-320px] h-[640px] w-[1100px] -translate-x-1/2"
        style={{
          background: "radial-gradient(ellipse at center,rgba(0,210,122,.13),transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[800px] px-7 pb-24 pt-[150px] lg:px-10 lg:pb-32">
        <PillBadge>Account deletion</PillBadge>

        <h1 className="mt-6 text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--color-ink)]">
          {`Delete your ${BRAND_NAME} account`}
        </h1>
        <p className="mt-5 max-w-[620px] text-[17.5px] leading-[1.65] text-[var(--color-muted)]">
          {`You can ask ${BRAND_NAME} to delete your account and the personal data linked to it at any time. This page explains how to request it, what we delete, what we must keep by law, and how long it takes.`}
        </p>
        <div className="mt-8">
          <MintButton href={MAILTO} external>
            Email a deletion request
          </MintButton>
        </div>

        <div className="mt-14 flex flex-col gap-6">
          <LegalSection title="Which apps this covers">
            <p>
              {`One ${BRAND_NAME} account is used across all of our Android apps. Deleting it removes your access to every one of them:`}
            </p>
            <ul>
              {APPS.map((app) => (
                <li key={app.name}>
                  <strong>{app.name}</strong> — {app.who}
                </li>
              ))}
            </ul>
            {brand.isOwnBrand && (
              <p>
                The names are written as on Google Play, where our developer name is{" "}
                <strong>{BRAND_NAME}</strong>.
              </p>
            )}
          </LegalSection>

          <LegalSection title="Delete it yourself in the app">
            <p>
              Open the menu shown here, read what will be deleted, then confirm. You do not need to
              write to us.
            </p>
            <ul>
              {IN_APP.map((app) => (
                <li key={app.name}>
                  <strong>{app.name}</strong> — {app.steps.join(" → ")}
                </li>
              ))}
            </ul>
            <p>
              Our other apps have no sign-up of their own, so they have no delete button. For those,
              email us as described below.
            </p>
          </LegalSection>

          <LegalSection title="How to request deletion by email">
            <ol>
              <li>
                Email <a href={MAILTO}>{DELETION_EMAIL}</a> from the email address registered on
                your account, or mention the phone number registered on it.
              </li>
              <li>
                Use the subject <strong>&ldquo;{DELETION_SUBJECT}&rdquo;</strong>.
              </li>
              <li>
                In the message, give the account&rsquo;s email address or phone number. If it is a
                business account, also give the business (shop) name.
              </li>
              <li>
                We may reply to confirm the request really comes from the account holder before we
                delete anything.
              </li>
            </ol>
            <p>
              <strong>Staff and rider accounts</strong>
              {` can also ask their shop owner to remove them. The owner can do this in the ${POS_APP} app, or on a computer at ${BRAND_APP_HOST}, under`}{" "}
              <strong>Settings → Staff &amp; access → Staff roles &amp; permissions</strong>. To
              delete your personal data as well, email us as described above.
            </p>
            {brand.isOwnBrand && (
              <p>
                <strong>{`Staff who joined ${GO_APP} with a code from the shop`}</strong> have no
                email or password with us. Ask the shop owner to remove you, or write to{" "}
                <a href={MAILTO}>{DELETION_EMAIL}</a>
                {" from any email address with your name and the shop’s name."}
              </p>
            )}
            <p>
              <strong>Customers of a shop</strong>
              {` (${STORE_APP} app) can delete their account themselves, straight away: open `}
              <strong>Account</strong> in the app and choose <strong>Delete my account</strong>,
              then confirm. On the shop&rsquo;s online order page it is the same:{" "}
              <strong>Your account</strong>, then <strong>Delete my account</strong>. Each shop also
              has its own page at <strong>/delete-account</strong> on its order page address. If you
              can no longer sign in, email us with the phone number you ordered with.
            </p>
          </LegalSection>

          <LegalSection title="What we delete">
            <ul>
              <li>Your account profile — name, email address, phone number, and password.</li>
              <li>Devices and sessions you are signed in on.</li>
              <li>Push notification tokens.</li>
              <li>
                <strong>Riders:</strong>{" "}
                {brand.isOwnBrand
                  ? "vehicle details, ID and licence numbers, uploaded documents and location history."
                  : "location history and uploaded documents."}
              </li>
              <li>
                <strong>Customers:</strong> saved delivery addresses, loyalty points and wallet
                balance at that shop. Past orders stay with the shop for its accounts, without your
                name or contact details.
              </li>
            </ul>
          </LegalSection>

          <LegalSection title="What we keep, and for how long">
            <ul>
              <li>
                <strong>Transaction, sales, and invoice records</strong> and{" "}
                <strong>tax records</strong> that a business is legally required to keep (for
                example by FBR or ZATCA) are kept for up to 7 years. Where the law allows, we
                anonymise them so they no longer identify you.
              </li>
              <li>
                <strong>Payment and billing records</strong> for your subscription are kept for as
                long as the law requires.
              </li>
            </ul>
            <p>
              Once the legal retention period ends, these records are deleted too. See the full
              retention table in our <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </LegalSection>

          <LegalSection title="How long it takes">
            <ul>
              <li>We confirm that we have received your request within 7 days.</li>
              <li>We complete verified deletion within 30 days of confirming it.</li>
            </ul>
          </LegalSection>

          <LegalSection title="More information">
            <p>
              Read our <Link href="/privacy">Privacy Policy</Link> for full detail on how we handle
              your data. Questions about deletion can go to <a href={MAILTO}>{DELETION_EMAIL}</a>.
            </p>
          </LegalSection>
        </div>
      </div>
    </div>
  );
}

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[20px] border border-[var(--color-line)] bg-white/[0.025] p-7 lg:p-8">
      <h2 className="mb-5 border-b border-[var(--color-line)] pb-4 text-[20px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
        {title}
      </h2>
      <div className="prose prose-tajir max-w-none prose-p:text-[15.5px] prose-p:leading-[1.7] prose-li:text-[15px] prose-li:leading-[1.65] prose-a:font-semibold prose-a:no-underline hover:prose-a:underline">
        {children}
      </div>
    </section>
  );
}
