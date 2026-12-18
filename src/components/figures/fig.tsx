import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FigText = {
  title: string;
  caption: string;
  /** Where the numbers come from, or that they are made up. */
  source?: string;
};

/** Frame of an article figure: a title, the picture, then caption and source. */
export function Fig({
  title,
  caption,
  source,
  tone = "sky",
  children,
}: FigText & { tone?: "sky" | "ink" | "plain"; children: ReactNode }) {
  return (
    <figure className="flex flex-col gap-4">
      <div
        className={cn(
          "flex flex-col gap-8 rounded-lg p-5 sm:p-9",
          tone === "sky" && "bg-sky",
          tone === "ink" && "dark bg-ink text-on-dark",
          tone === "plain" && "window",
        )}
      >
        <p className="max-w-170 text-[length:clamp(22px,2.2vw,28px)] leading-[1.15] font-medium tracking-[-0.035em] text-balance">
          {title}
        </p>
        {children}
      </div>
      <FigCaption caption={caption} source={source} />
    </figure>
  );
}

export function FigCaption({
  caption,
  source,
}: Pick<FigText, "caption" | "source">) {
  return (
    <figcaption className="max-w-190 text-[15px] leading-[1.5] text-ink-700">
      {caption}
      {source && (
        <span className="mt-1 block text-[14px] text-ink-600">{source}</span>
      )}
    </figcaption>
  );
}
