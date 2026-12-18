import Link from "next/link";
import { CoverThumb } from "@/components/post/cover-thumb";
import type { Article } from "@/lib/articles";

const row =
  "grid gap-x-12 gap-y-2 border-t border-ink-200 py-8 md:grid-cols-[200px_1.35fr_1fr_110px] md:items-center";

/** Articles as a plain reading list. Those that are not written yet have no link. */
export function ArticleRows({ articles }: { articles: Article[] }) {
  return (
    <div className="border-b border-ink-200">
      {articles.map((a) => {
        const body = (
          <>
            {a.slug ? (
              <CoverThumb slug={a.slug} className="max-md:mb-3" />
            ) : (
              <span className="max-md:hidden" />
            )}
            <h3 className="max-w-140 text-[length:clamp(22px,2.1vw,28px)] leading-[1.18] font-medium tracking-[-0.03em] transition-colors group-hover:text-signal">
              {a.title}
            </h3>
            <p className="text-[16px] leading-[1.5] text-ink-600">{a.intro}</p>
            <p className="text-[15px] leading-[1.5] text-ink-600 md:text-right">
              <span className="font-semibold text-ink">{a.tag}</span>
              <br className="max-md:hidden" />{" "}
              {a.slug ? `${a.minutes} min read` : "Being written"}
            </p>
          </>
        );
        return a.slug ? (
          <Link
            key={a.title}
            href={`/insights/${a.slug}`}
            className={`group in ${row}`}
          >
            {body}
          </Link>
        ) : (
          <div key={a.title} className={`in ${row}`}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
