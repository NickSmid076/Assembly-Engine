import { Words } from "@/components/ui/kinetic";
import { Mat } from "@/components/ui/window";
import { cn } from "@/lib/cn";

/**
 * Dates as amended by the Digital Omnibus on AI. Re-check before launch, and move
 * `passed` (the share of the stretch to the next date that lies behind us) along.
 */
const DATES = [
  { date: "2 Feb 2025", text: "Banned practices apply.", passed: 1 },
  {
    date: "2 Aug 2025",
    text: "Rules for general-purpose AI models.",
    passed: 1,
  },
  {
    date: "2 Aug 2026",
    text: "Transparency: people must be told when they deal with AI.",
    passed: 0.3,
  },
  {
    date: "2 Dec 2027",
    text: "Stand-alone high-risk systems. Moved from August 2026.",
    passed: 0,
  },
  {
    date: "2 Aug 2028",
    text: "High-risk AI inside regulated products.",
    passed: 0,
  },
];

export function Timeline() {
  return (
    <section>
      <Mat tone="ink" className="flex flex-col gap-16 py-28">
        <div className="flex flex-col gap-6">
          <h2 className="type-display max-w-220">
            <Words>The EU AI Act, on one line.</Words>
          </h2>
          <p className="max-w-165 text-[18px] leading-[1.55] text-on-dark-muted">
            Most office use of AI is low risk. The work is knowing what you use,
            telling people when AI is involved and keeping a person in charge.
          </p>
        </div>
        <ol className="rvs grid gap-y-8 lg:grid-cols-5 lg:pt-8">
          {DATES.map(({ date, text, passed }) => (
            <li
              key={date}
              className="relative flex flex-col gap-2 border-t border-white/24 pt-6 lg:pr-8"
            >
              <span
                aria-hidden="true"
                className="absolute -top-0.5 left-0 h-0.75 bg-signal-dark"
                style={{ width: `${passed * 100}%` }}
              />
              {passed > 0 && passed < 1 && (
                <span
                  className="absolute -top-9 flex h-9 flex-col items-center justify-between text-[14px] font-semibold text-success-dark"
                  style={{ left: `${passed * 100}%`, translate: "-50% 0" }}
                >
                  Today
                  <span aria-hidden="true" className="h-3.5 w-0.5 bg-current" />
                </span>
              )}
              <span
                className={cn(
                  "text-[24px] leading-tight font-medium tracking-[-0.035em]",
                  passed === 0 && "text-on-dark-muted",
                )}
              >
                {date}
              </span>
              <span className="max-w-75 text-[16px] leading-[1.5] text-on-dark-muted">
                {text}
              </span>
            </li>
          ))}
        </ol>
        <p className="max-w-190 text-[15px] leading-[1.5] text-on-dark-muted">
          Dates as amended by the Digital Omnibus on AI, published on 24 July
          2026. This is a summary to plan with. It is not legal advice.
        </p>
      </Mat>
    </section>
  );
}
