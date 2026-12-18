import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

/** Says that a demo shows made-up data. */
export function DemoNote() {
  return <span className="text-[13px] text-ink-600">Demo, fictional data</span>;
}

export function PauseButton({
  paused,
  onToggle,
  className,
}: {
  paused: boolean;
  onToggle: () => void;
  className?: string;
}) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? "Play animation" : "Pause animation"}
      className={cn(
        "inline-flex size-11 flex-none items-center justify-center rounded-md border border-current/40 hover:border-current",
        className,
      )}
    >
      <Icon aria-hidden size={16} />
    </button>
  );
}
