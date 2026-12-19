import { Link } from "@/i18n/navigation";
import { formatGuideDate, postKind, readMinutes, topicOf, type Guide } from "@/content/guides";

/**
 * One blog post as a card (hub, category and author pages). Shows the
 * category, a News badge for news posts, and the updated date so readers can
 * see the post is current.
 */
export function PostCard({ post, featured = false }: { post: Guide; featured?: boolean }) {
  const news = postKind(post) === "news";
  const date = post.dateModified;
  return (
    <Link
      href={`/guides/${post.slug}`}
      className={`flex h-full flex-col rounded-[20px] border border-[var(--color-line-2)] bg-[var(--color-bg-2)] p-5 transition-[border-color,transform] duration-200 hover:-translate-y-[2px] hover:border-[var(--color-mint-line)] md:p-6 ${
        featured ? "md:p-8" : ""
      }`}
    >
      <span className="flex flex-wrap items-center gap-2 text-[12.5px] font-semibold">
        {news && (
          <span className="rounded-full bg-[var(--color-ink)] px-[9px] py-[2px] text-[11.5px] uppercase tracking-[0.08em] text-[var(--color-bg)]">
            News
          </span>
        )}
        <span className="text-[var(--color-mint-2)]">{topicOf(post).name}</span>
      </span>
      <h2
        className={`mt-2 font-bold leading-[1.3] tracking-[-0.015em] text-[var(--color-ink)] ${
          featured ? "text-[clamp(22px,2.6vw,28px)]" : "text-[19px]"
        }`}
      >
        {post.title}
      </h2>
      <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-[var(--color-body)]">
        {post.summary}
      </p>
      <span className="mt-4 text-[13px] font-semibold text-[var(--color-ink-3)]">
        {post.dateModified !== post.datePublished ? "Updated " : ""}
        <time dateTime={date}>{formatGuideDate(date)}</time> · {readMinutes(post)} min read{" "}
        <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
