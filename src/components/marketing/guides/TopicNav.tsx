import { Link } from "@/i18n/navigation";
import { GUIDES_HUB, TOPICS_WITH_POSTS, postsInTopic, topicPath } from "@/content/guides";

/** The category chips across the top of the blog. `current` = a topic slug, or "all". */
export function TopicNav({ current }: { current: string }) {
  const chip = (active: boolean) =>
    `inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition-colors ${
      active
        ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-bg)]"
        : "border-[var(--color-line-2)] bg-[var(--color-bg-2)] text-[var(--color-ink-3)] hover:border-[var(--color-mint-line)] hover:text-[var(--color-ink)]"
    }`;
  return (
    <nav
      aria-label="Blog categories"
      className="-mx-4 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex w-max gap-2 md:w-auto md:flex-wrap">
        <li>
          <Link
            href={GUIDES_HUB.path}
            className={chip(current === "all")}
            aria-current={current === "all" ? "page" : undefined}
          >
            All posts
          </Link>
        </li>
        {TOPICS_WITH_POSTS.map((t) => (
          <li key={t.slug}>
            <Link
              href={topicPath(t)}
              className={chip(current === t.slug)}
              aria-current={current === t.slug ? "page" : undefined}
            >
              {t.name}
              <span className="text-[12px] opacity-70">{postsInTopic(t.slug).length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
