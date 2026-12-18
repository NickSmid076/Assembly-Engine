import { cn } from "@/lib/cn";

type List = {
  title: string;
  tone: "success" | "warning" | "signal";
  items: (readonly [title: string, text?: string])[];
};

const TONE = {
  success: "text-success",
  warning: "text-warning",
  signal: "text-signal",
};

/** Two lists that answer each other, side by side on tinted tiles. */
export function TwoLists({ lists }: { lists: [List, List] }) {
  return (
    <div className="rvs grid gap-4 lg:grid-cols-2">
      {lists.map((l, i) => (
        <section
          key={l.title}
          className={cn(
            "flex flex-col gap-8 rounded-lg p-6 sm:p-10",
            i === 0 ? "bg-tint" : "bg-ink-50",
          )}
        >
          <h3
            className={cn(
              "text-[length:clamp(26px,2.5vw,34px)] leading-[1.12] font-medium tracking-[-0.035em]",
              TONE[l.tone],
            )}
          >
            {l.title}
          </h3>
          <ul className="flex flex-col gap-6">
            {l.items.map(([title, text]) => (
              <li key={title} className="flex flex-col gap-1">
                <span className="text-[19px] font-semibold tracking-[-0.015em]">
                  {title}
                </span>
                {text && (
                  <span className="max-w-115 text-[16px] leading-[1.5] text-ink-600">
                    {text}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
