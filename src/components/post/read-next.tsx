import { ArticleRows } from "@/components/insights/article-rows";
import { MoreLink } from "@/components/shared/more-link";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { ARTICLES } from "@/lib/articles";

export function ReadNext({ slug }: { slug: string }) {
  // One on the same topic, then whatever comes after this article in the list.
  const at = ARTICLES.findIndex((a) => a.slug === slug);
  const others = [...ARTICLES.slice(at + 1), ...ARTICLES.slice(0, at)].filter(
    (a) => a.slug,
  );
  const same = others.find((a) => a.tag === ARTICLES[at].tag);
  const next = [...new Set([same ?? others[0], ...others])].slice(0, 2);
  return (
    <section>
      <Container className="flex flex-col items-stretch gap-8 pt-8 pb-28">
        <h2 className="type-title">
          <Words>Read next.</Words>
        </h2>
        <ArticleRows articles={next} />
        <MoreLink href="/insights" className="self-start">
          All articles
        </MoreLink>
      </Container>
    </section>
  );
}
