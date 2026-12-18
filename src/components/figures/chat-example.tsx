"use client";

import { Window } from "@/components/ui/window";
import { cn } from "@/lib/cn";
import { useStage } from "@/lib/use-stage";
import { FigCaption } from "./fig";

const NOTES = [
  ["Said first", "The disclosure is visible before anyone types."],
  ["Said again", "A small label sits next to the assistant’s name."],
  ["A way out", "There is always a route to a person."],
];

/** A website chat that says what it is. The three details light up in turn. */
export function ChatExample() {
  const v = useStage();
  const on = v.reduce ? -1 : Math.floor(v.sec / 3) % 3;
  const ring = (i: number) =>
    cn(
      "rounded-md border-2 transition-colors duration-300",
      on === i ? "border-signal" : "border-transparent",
    );
  return (
    <figure className="flex flex-col gap-4">
      <Window
        v={v}
        title="A chat window that says what it is"
        note="Example firm, fictional"
      >
        <div className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr]">
          <div className="rounded-lg bg-sky p-4 sm:p-8">
            <div className="mx-auto flex max-w-95 flex-col gap-3 rounded-lg bg-white p-4 shadow-card">
              <p
                className={cn(
                  "bg-tint px-3 py-2.5 text-[15px] leading-[1.45]",
                  ring(0),
                )}
              >
                You are chatting with an AI assistant. A colleague reviews
                questions about your file.
              </p>
              <p className="flex items-center gap-2 text-[15px] font-semibold">
                Lindehof assistant
                <span
                  className={cn(
                    "bg-ink px-1.5 py-0.5 text-[13px] text-white",
                    ring(1),
                  )}
                >
                  AI
                </span>
              </p>
              <p className="max-w-70 rounded-md bg-ink-50 px-3.5 py-2.5 text-[15px] leading-[1.45]">
                Hello. What would you like to know about our services?
              </p>
              <p className="max-w-70 self-end rounded-md bg-ink px-3.5 py-2.5 text-[15px] leading-[1.45] text-white">
                When do you need my annual statement?
              </p>
              <p className={cn("mt-2 px-3 py-2 text-[15px]", ring(2))}>
                Prefer a person?{" "}
                <span className="font-semibold text-signal">Email us</span>
              </p>
            </div>
          </div>
          <ol className="flex flex-col">
            {NOTES.map(([t, d], i) => (
              <li
                key={t}
                className="relative flex flex-col gap-0.5 border-t border-ink-200 py-4"
              >
                <span
                  aria-hidden="true"
                  className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal"
                  data-full={on === i}
                />
                <span className="text-[18px] font-semibold tracking-[-0.015em]">
                  {t}
                </span>
                <span className="text-[16px] leading-[1.45] text-ink-600">
                  {d}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Window>
      <FigCaption caption="What a clear website chatbot can look like. The firm and the conversation are made up." />
    </figure>
  );
}
