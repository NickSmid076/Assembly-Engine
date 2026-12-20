import type { ReactNode } from "react";
import { Blob } from "@/components/ui/blob";
import { Container } from "@/components/ui/container";
import { DemoNote, PauseButton } from "@/components/ui/stage";
import { cn } from "@/lib/cn";

type Clock = {
  paused: boolean;
  toggle: () => void;
  stage: Record<string, unknown>;
};

/** A demo in a white app window: title, the demo label and a pause button, then the demo. */
export function Window({
  v,
  title,
  note,
  className,
  children,
}: {
  v: Clock;
  title: ReactNode;
  note?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div {...v.stage} className={cn("window rounded-lg", className)}>
      <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-6 border-b border-ink-100 py-1 pr-2 pl-5 sm:pl-7">
        <span className="text-[15px] font-semibold">{title}</span>
        <span className="flex items-center gap-2">
          {note ? (
            <span className="text-[13px] text-ink-600">{note}</span>
          ) : (
            <DemoNote />
          )}
          <PauseButton
            paused={v.paused}
            onToggle={v.toggle}
            className="border-transparent text-ink-600 hover:bg-ink-50 hover:text-ink"
          />
        </span>
      </div>
      <div className="p-5 sm:p-7">{children}</div>
    </div>
  );
}

/** A flat coloured sheet, inset from the page edge. */
export function Sheet({
  tone = "sky",
  children,
}: {
  tone?: "sky" | "ink";
  children: ReactNode;
}) {
  return (
    <div className="sm:px-3">
      <div
        className={cn(
          "relative isolate overflow-clip sm:rounded-sheet",
          tone === "sky" ? "bg-sky" : "dark bg-ink text-on-dark",
        )}
      >
        <Blob
          shape={tone === "sky" ? 0 : 2}
          className={cn(
            "-top-[18%] -right-[8%] -z-10 w-[min(62%,820px)]",
            tone === "sky" ? "text-white/45" : "text-raised/70",
          )}
        />
        <Blob
          shape={1}
          className={cn(
            "-bottom-[22%] -left-[10%] -z-10 w-[min(48%,620px)]",
            tone === "sky" ? "text-tint/80" : "text-raised/45",
          )}
        />
        {children}
      </div>
    </div>
  );
}

/** A sheet with its content at page width. */
export function Mat({
  id,
  tone,
  className,
  children,
}: {
  id?: string;
  tone?: "sky" | "ink";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Sheet tone={tone}>
      <Container id={id} className={className}>
        {children}
      </Container>
    </Sheet>
  );
}
