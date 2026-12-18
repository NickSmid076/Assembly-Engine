import { Words } from "@/components/ui/kinetic";
import type { MDXContent } from "mdx/types";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ModuleField } from "@/components/post/module-field";
import { ReadNext } from "@/components/post/read-next";
import { Ref, Sources, type Source } from "@/components/post/sources";
import { ARTICLES } from "@/lib/articles";
import { COVERS } from "@/lib/covers";
import { pageMeta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () =>
  ARTICLES.flatMap((a) => (a.slug ? [{ slug: a.slug }] : []));

const find = (slug: string) =>
  ARTICLES.find((a) => a.slug === slug) ?? notFound();

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = find(slug);
  return pageMeta(a.title, a.intro, `/insights/${slug}`);
}

export default async function Page({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const a = find(slug);
  const {
    default: Body,
    lead,
    sources = [],
  } = (await import(`@/content/insights/${slug}.mdx`)) as {
    default: MDXContent;
    lead: string;
    sources?: Source[];
  };
  return (
    <>
      <article className="pt-16 pb-24">
        <div className="mx-auto flex max-w-252 flex-col gap-6 px-6 pb-12">
          <nav aria-label="Breadcrumb" className="text-[15px] text-ink-600">
            <Link
              href="/insights"
              className="inline-flex min-h-6 items-center text-signal hover:text-signal-hover"
            >
              Insights
            </Link>{" "}
            / {a.tag}
          </nav>
          <h1 className="type-display">
            <Words>{a.title}</Words>
          </h1>
          <p className="max-w-170 text-[22px] leading-[1.5] text-ink-600">
            {lead}
          </p>
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex size-11 items-center justify-center rounded-tile bg-tint font-semibold text-signal"
            >
              NS
            </span>
            <span className="flex flex-col">
              <span className="text-[15px] font-semibold">Nick Smid</span>
              <span className="text-[14px] text-ink-600">
                Founder, Assembly Engine. {a.minutes} min read
              </span>
            </span>
          </div>
        </div>
        {COVERS[slug] && <ModuleField slug={slug} />}
        <div className="prose px-6 pt-12">
          <Body
            components={{
              Ref: ({ n }: { n: number }) => (
                <Ref n={n} source={sources[n - 1]} />
              ),
            }}
          />
          {sources.length > 0 && <Sources items={sources} />}
        </div>
      </article>
      <ReadNext slug={slug} />
    </>
  );
}
