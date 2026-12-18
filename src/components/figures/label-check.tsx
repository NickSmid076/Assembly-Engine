"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { Fig } from "./fig";

type End = { verdict: string; text: string; tone: string };
type Ask = { ask: string; yes: number | End; no: number | End };

const none = {
  verdict: "No label needed",
  text: "None of the everyday transparency situations applies. Your own professional rules may still ask for more.",
  tone: "text-success",
};
const TREE: Ask[] = [
  {
    ask: "Does AI make something that a client or the public sees?",
    yes: 1,
    no: none,
  },
  {
    ask: "Does the person deal with the AI directly, in a chat, on the phone or in an automatic reply?",
    yes: {
      verdict: "Tell them it is AI",
      text: "Say so before the conversation starts, in plain words. Only if it is obvious to everyone can you leave it out.",
      tone: "text-signal",
    },
    no: 2,
  },
  {
    ask: "Is it an image, sound or video that could pass for a real person, place or event?",
    yes: {
      verdict: "Label it",
      text: "Mark it clearly as made or changed with AI. For photos of your own team: better not to use it at all.",
      tone: "text-warning",
    },
    no: 3,
  },
  {
    ask: "Is it published text about a matter of public interest, such as a change in tax law?",
    yes: 4,
    no: none,
  },
  {
    ask: "Did someone who knows the subject check the facts, and does a named person or team take responsibility?",
    yes: {
      verdict: "Probably no label",
      text: "The Act makes an exception here. Keep a note of who reviewed it and when.",
      tone: "text-success",
    },
    no: {
      verdict: "Label it",
      text: "Say that the text was generated with AI. Or let a colleague review it first.",
      tone: "text-warning",
    },
  },
];

/** The transparency rules as at most five questions. */
export function LabelCheck() {
  const [path, setPath] = useState<("yes" | "no")[]>([]);
  let at: number | End = 0;
  for (const a of path) if (typeof at === "number") at = TREE[at][a];
  const end = typeof at === "number" ? null : at;
  return (
    <Fig
      title="Does this need a label?"
      caption="A quick check of the Article 50 duties for something your office makes with AI. Not legal advice."
      source="Based on Article 50 of the AI Act and the European Commission’s guidelines (C/2026/6005)."
    >
      <div className="flex min-h-70 flex-col justify-between gap-6 rounded-md bg-white p-5 sm:p-8">
        <div key={path.length} className="in" aria-live="polite">
          {end ? (
            <>
              <p
                className={cn(
                  "text-[length:clamp(36px,4.4vw,60px)] leading-none font-medium tracking-[-0.05em]",
                  end.tone,
                )}
              >
                {end.verdict}
              </p>
              <p className="mt-4 max-w-140 text-[18px] leading-[1.5]">
                {end.text}
              </p>
            </>
          ) : (
            <p className="max-w-170 text-[length:clamp(24px,2.8vw,36px)] leading-[1.15] font-medium tracking-[-0.04em] text-balance">
              {TREE[at as number].ask}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="flex flex-wrap gap-2">
            {end ? (
              <Button variant="outline" onClick={() => setPath([])}>
                Check something else
              </Button>
            ) : (
              <>
                <Button onClick={() => setPath([...path, "yes"])}>Yes</Button>
                <Button
                  variant="outline"
                  onClick={() => setPath([...path, "no"])}
                >
                  No
                </Button>
                {path.length > 0 && (
                  <button
                    type="button"
                    className="min-h-11 px-3 text-[15px] font-semibold text-signal hover:text-signal-hover"
                    onClick={() => setPath(path.slice(0, -1))}
                  >
                    Back
                  </button>
                )}
              </>
            )}
          </span>
          <span aria-hidden="true" className="flex gap-1.5">
            {TREE.map((t, i) => (
              <span
                key={t.ask}
                className={cn(
                  "size-3 transition-colors",
                  i < path.length || end ? "bg-signal" : "bg-ink-200",
                )}
              />
            ))}
          </span>
        </div>
      </div>
    </Fig>
  );
}
