import type { CustomerStory } from "./types";
import meersCafe from "./meers-cafe";

export type * from "./types";

/** Every published story, newest first. */
export const CUSTOMER_STORIES: readonly CustomerStory[] = [meersCafe];

export const CUSTOMERS_HUB = {
  path: "/customers",
  updated: "2026-12-02",
  seo: {
    title: "Customer Stories",
    description:
      "How real shops and restaurants run on Tajir Point: what they set up, how their day works, and what they use. Written with their permission.",
    keywords: ["tajir point customers", "pos customer story pakistan", "restaurant pos case study"],
  },
} as const;

export function storyPath(slug: string): string {
  return `/customers/${slug}`;
}

export function getCustomerStory(slug: string): CustomerStory | undefined {
  return CUSTOMER_STORIES.find((s) => s.slug === slug);
}
