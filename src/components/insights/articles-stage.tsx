"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { PUBLISHED, TAGS } from "@/lib/articles";
import { ArticleRows } from "./article-rows";

export function ArticlesStage() {
  const [tag, setTag] = useState("All");
  return (
    <Container className="flex flex-col gap-10 py-28">
      <h2 className="type-title">
        <Words>All articles, by topic.</Words>
      </h2>
      <div
        className="-ml-3.5 flex flex-wrap gap-1"
        role="group"
        aria-label="Filter by topic"
      >
        {TAGS.map((t) => (
          <button
            key={t}
            type="button"
            className="tab min-h-11 cursor-pointer rounded-md px-3.5 text-[16px] font-semibold text-ink-600 hover:text-ink aria-pressed:bg-sky aria-pressed:text-ink"
            onClick={() => setTag(t)}
            aria-pressed={t === tag}
          >
            {t}
          </button>
        ))}
      </div>
      <ArticleRows
        articles={PUBLISHED.filter((a) => tag === "All" || a.tag === tag)}
      />
    </Container>
  );
}
