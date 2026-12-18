"use client";

import { useState } from "react";
import { Window } from "@/components/ui/window";
import { cn } from "@/lib/cn";
import { useStage } from "@/lib/use-stage";
import { FigCaption, type FigText } from "./fig";

type Step = {
  title: string;
  text?: string;
  who?: "ai" | "person";
};
const WHO = { ai: "Software can do this", person: "A person decides" };

/** Work moving through its steps, with the human step marked. A fork lets the reader choose. */
export function Flow({
  title,
  label,
  steps,
  cols = steps.length,
  fork,
  foot,
  caption,
  source,
}: FigText & {
  label?: string;
  steps: Step[];
  cols?: number;
  fork?: { question: string; yes: string; no: string };
  foot?: string;
}) {
  const v = useStage();
  const [answer, setAnswer] = useState<"yes" | "no">();
  const at = v.reduce
    ? steps.length
    : Math.floor(v.sec / 2) % (steps.length + 1);
  return (
    <figure className="flex flex-col gap-4">
      <Window v={v} title={title} note={label}>
        <ol
          className="flow-grid grid gap-3"
          style={{ "--cols": `repeat(${cols}, 1fr)` }}
        >
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={cn(
                "node relative flex flex-col gap-1.5 rounded-md border-[1.5px] px-4 pt-5 pb-4",
                s.who === "person" ? "bg-sky" : "bg-white",
                i === at ? "border-signal" : "border-ink-200",
              )}
              data-lit={i === at}
            >
              <span
                aria-hidden="true"
                className="link-fill-x absolute inset-x-3 top-2 h-1 bg-signal"
                data-full={i <= at}
              />
              <span className="text-[14px] text-ink-600">
                {s.who ? WHO[s.who] : `Step ${i + 1}`}
              </span>
              <span className="text-[17px] leading-[1.25] font-semibold tracking-[-0.01em]">
                {s.title}
              </span>
              {s.text && (
                <span className="text-[15px] leading-[1.45] text-ink-600">
                  {s.text}
                </span>
              )}
            </li>
          ))}
        </ol>
        {fork && (
          <div className="mt-5 flex min-h-32 flex-col gap-3 rounded-md bg-ink-50 p-5 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex flex-col gap-3 sm:w-1/2">
              <span className="text-[18px] leading-[1.3] font-semibold tracking-[-0.015em]">
                {fork.question}
              </span>
              <span
                className="flex gap-2"
                role="group"
                aria-label="Your answer"
              >
                {(["yes", "no"] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={answer === a}
                    onClick={() => setAnswer(a)}
                    className="tab min-h-11 rounded-md border border-ink-400 bg-white px-5 text-[15px] font-semibold hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
                  >
                    {a === "yes" ? "Yes" : "No"}
                  </button>
                ))}
              </span>
            </div>
            <p
              key={answer}
              aria-live="polite"
              className="in text-[17px] leading-[1.5] sm:w-1/2"
            >
              {answer ? (
                fork[answer]
              ) : (
                <span className="text-ink-600">
                  Pick an answer to see where the work goes next.
                </span>
              )}
            </p>
          </div>
        )}
        {foot && <p className="mt-5 text-[15px] text-ink-600">{foot}</p>}
      </Window>
      <FigCaption caption={caption} source={source} />
    </figure>
  );
}
