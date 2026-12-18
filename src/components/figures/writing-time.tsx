"use client";

import { Window } from "@/components/ui/window";
import { useStage } from "@/lib/use-stage";
import { FigCaption } from "./fig";

const PARTS = [
  { name: "Thinking", before: 18, after: 20, cls: "bg-signal-dark text-ink" },
  { name: "Drafting", before: 60, after: 12, cls: "bg-ink text-white" },
  { name: "Editing", before: 22, after: 28, cls: "bg-signal text-white" },
];

/** A writing task that folds from drafting into thinking and editing. */
export function WritingTime() {
  const v = useStage();
  const after = v.reduce || v.sec % 8 >= 3;
  return (
    <figure className="flex flex-col gap-4">
      <Window
        v={v}
        title="One writing task"
        note="Illustration, not measured shares"
      >
        <p
          key={String(after)}
          className="in text-[length:clamp(26px,3vw,40px)] leading-[1.1] font-medium tracking-[-0.04em]"
        >
          {after
            ? "With AI: less drafting, more judging"
            : "Without AI: mostly drafting"}
        </p>
        <div className="mt-6 flex h-28 gap-1 bg-ink-50">
          {PARTS.map((p) => (
            <span
              key={p.name}
              className={`flex items-end overflow-hidden p-2 text-[14px] font-semibold transition-[width] duration-700 ease-out sm:p-3 sm:text-[16px] ${p.cls}`}
              style={{ width: `${after ? p.after : p.before}%` }}
            >
              <span className="max-sm:hidden">{p.name}</span>
            </span>
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
          {PARTS.map((p) => (
            <li key={p.name} className="flex items-center gap-2">
              <span aria-hidden="true" className={`size-3 ${p.cls}`} />
              {p.name}
            </li>
          ))}
        </ul>
      </Window>
      <FigCaption
        caption="AI takes over much of the rough drafting. Thinking and editing become a larger share of a shorter task."
        source="Proportions are illustrative, based on the description by Noy and Zhang (2023)."
      />
    </figure>
  );
}
