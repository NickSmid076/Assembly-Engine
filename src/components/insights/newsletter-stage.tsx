"use client";

import { Window } from "@/components/ui/window";
import { cn } from "@/lib/cn";
import { useNewsletter } from "./logic";

export function NewsletterStage() {
  const v = useNewsletter();
  return (
    <Window
      v={v}
      title="In your inbox"
      note="Example subjects"
      className="text-ink"
    >
      <ul className="-mx-3 -my-3 flex flex-col">
        {v.mails.map((m) => (
          <li
            key={m.when}
            className={cn(
              "flex flex-col gap-1 rounded-md px-4 py-4 transition-colors duration-300",
              m.on && "bg-sky",
            )}
          >
            <span className="text-[14px] text-ink-600">{m.when}</span>
            <span className="text-[18px] leading-[1.3] font-medium tracking-[-0.015em]">
              {m.subject}
            </span>
          </li>
        ))}
      </ul>
    </Window>
  );
}
