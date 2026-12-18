import { MoreLink } from "./more-link";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { cn } from "@/lib/cn";

type Starter = { service: string; title: string; text: string; scope: string };
const TONE = {
  success: "text-success",
  warning: "text-warning",
  muted: "text-ink-600",
};

/** Three small first projects. The first one is the largest tile and shows an example. */
export function Starters({
  title,
  items,
  example,
  note,
}: {
  title: string;
  items: [Starter, Starter, Starter];
  example: {
    title: string;
    rows: [label: string, state: string, tone: keyof typeof TONE][];
  };
  note: string;
}) {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-24">
        <h2 className="type-title max-w-200">
          <Words>{title}</Words>
        </h2>
        <div className="rvs grid gap-4 lg:grid-cols-2 lg:grid-rows-2">
          {items.map((s, i) => (
            <article
              key={s.service}
              className={cn(
                "group flex flex-col overflow-clip rounded-lg p-6 sm:p-10",
                i === 0 && "gap-10 bg-sky pb-0 sm:pb-0 lg:row-span-2",
                i === 1 && "bg-tint",
                i === 2 && "bg-ink-50",
              )}
            >
              <div className="flex grow flex-col items-start gap-4">
                <span className="text-[15px] font-semibold text-signal">
                  {s.service}
                </span>
                <h3 className="text-[length:clamp(26px,2.5vw,34px)] leading-[1.12] font-medium tracking-[-0.035em]">
                  {s.title}
                </h3>
                <p className="max-w-115 text-[17px] leading-[1.55] text-ink-700">
                  {s.text}
                </p>
                <p className="max-w-115 text-[16px] leading-[1.5] text-ink-600">
                  {s.scope}
                </p>
                <MoreLink href="#scan" className="mt-auto">
                  Check if it fits, free
                </MoreLink>
              </div>
              {i === 0 && (
                <div className="sheet window -mb-4 rounded-lg p-6 pb-10 text-[16px]">
                  <p className="flex items-baseline justify-between gap-4 pb-3 font-semibold">
                    {example.title}
                    <span className="text-[13px] font-normal text-ink-600">
                      Example
                    </span>
                  </p>
                  {example.rows.map(([client, state, tone]) => (
                    <p
                      key={client}
                      className="flex items-baseline justify-between gap-4 border-t border-ink-100 py-3"
                    >
                      {client}
                      <span className={cn("text-right", TONE[tone])}>
                        {state}
                      </span>
                    </p>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
        <p className="max-w-165 text-[16px] leading-[1.5] text-ink-600">
          {note}
        </p>
      </Container>
    </section>
  );
}
