/**
 * Customer stories (/customers and /customers/<slug>).
 *
 * Rules (owner, 2 Dec 2026, and the marketing review of 16 Nov):
 *  - Only real customers, and only with their permission. Written by us, so
 *    no quotes are put in the customer's mouth: no testimonial unless they
 *    gave us the words.
 *  - No sales figures, order counts or revenue unless the customer agreed to
 *    them. Meer's Cafe: no numbers (owner, 2 Dec 2026).
 *  - Only what is set up and live for them today.
 */

export interface StoryBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface StoryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface CustomerStory {
  slug: string;
  /** The business's own name, as they write it. */
  name: string;
  /** "Rawalpindi". */
  city: string;
  country: string;
  /** "Fast food café". */
  kind: string;
  /** Industry page or business page this story belongs to. */
  businessPath: string;
  /** One line for cards. */
  summary: string;
  seo: { title: string; description: string; keywords: string[] };
  og: { eyebrow: string; title: string; sub: string; pills: string[] };
  /** The story's headline (H1). */
  headline: string;
  intro: string;
  /** Short facts in the side panel. */
  facts: { label: string; value: string }[];
  /** What they use, as plain names. */
  uses: string[];
  /** Their own public pages we may link to. */
  links: { label: string; url: string }[];
  image?: StoryImage;
  /**
   * The customer's own words, only when they gave them to us (never written
   * by us). `note` says when and how, e.g. "Told to our team, December 2026,
   * translated from Urdu".
   */
  quote?: { text: string; by: string; note: string };
  blocks: StoryBlock[];
  /** Shown under the story: who wrote it and on what terms. */
  disclosure: string;
  datePublished: string;
  dateModified: string;
}
