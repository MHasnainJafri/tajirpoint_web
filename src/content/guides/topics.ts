import { BRAND_NAME } from "@/lib/config/brand";

/**
 * Blog categories (19 Dec 2026). Each post's free-text `category` label maps to
 * one topic; the topic has its own page at /guides/category/<slug>.
 *
 * A topic with no posts gets no page, no link and no sitemap entry, so an empty
 * category never ships as a thin page.
 */
export interface Topic {
  slug: string;
  name: string;
  /** One line under the h1 on the category page. */
  intro: string;
  seoTitle: string;
  /** 140-160 characters. */
  seoDescription: string;
  /** Free-text `category` labels that belong here. */
  categories: readonly string[];
}

export const TOPICS: readonly Topic[] = [
  {
    slug: "restaurants",
    name: "Restaurants",
    intro:
      "Opening, costing and running a restaurant or takeaway, and choosing the system behind it.",
    seoTitle: "Restaurant Guides: POS, Food Cost, Opening",
    seoDescription:
      "Practical guides for restaurant and takeaway owners in Pakistan: choosing a restaurant POS, working out food cost and the checklist for opening day.",
    categories: ["Restaurants"],
  },
  {
    slug: "tax-compliance",
    name: "Tax & compliance",
    intro: "FBR, PRA and SRB invoicing rules in plain words, each with the official source.",
    seoTitle: "FBR, PRA & SRB POS Guides for Pakistan",
    seoDescription:
      "Plain guides to FBR, PRA and SRB POS integration in Pakistan: who must integrate, what the invoice needs and the official sources, checked and dated.",
    categories: ["Tax & compliance"],
  },
  {
    slug: "shops-khata-stock",
    name: "Shops, khata & stock",
    intro:
      "Customer credit, cash and stock for shops that sell over the counter and distributors that sell from a van.",
    seoTitle: "Shop Guides: Digital Khata and Stock Counts",
    seoDescription:
      "Guides for shop owners: moving your khata from paper to a digital ledger, counting stock without closing the shop and keeping credit under control.",
    categories: ["Credit & cash", "Stock", "Distribution"],
  },
  {
    slug: "choosing-switching",
    name: "Choosing & switching",
    intro: "Comparing POS systems and moving from Excel or paper without losing data.",
    seoTitle: "Choosing a POS and Switching from Excel",
    seoDescription:
      "How to compare POS software in Pakistan and switch from Excel, paper or an old POS: what to ask in a demo, what it really costs and how data moves.",
    categories: ["Choosing a POS", "Getting started"],
  },
  {
    slug: "product-news",
    name: "Product news",
    intro: `What changed in ${BRAND_NAME} this month, in plain words.`,
    seoTitle: `${BRAND_NAME} Product News and Updates`,
    seoDescription: `${BRAND_NAME} product news: new features for shops and restaurants each month, who they are for and how to switch them on, written in plain words.`,
    categories: ["Product news"],
  },
];

export function topicForCategory(category: string): Topic | undefined {
  return TOPICS.find((t) => t.categories.includes(category));
}

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export const topicPath = (t: Topic) => `/guides/category/${t.slug}`;
