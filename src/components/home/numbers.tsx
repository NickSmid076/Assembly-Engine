import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

/** A percentage counting up over a hundred marks, one per company in a hundred. */
function Share({
  from,
  to,
  accent,
  children,
}: {
  from: number;
  to: number;
  accent?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="share flex flex-col gap-6">
      {/* Literal values: Safari and Firefox do not count between variables. */}
      <style>{`@keyframes count-${to}{from{--count:${from}}to{--count:${to}}}`}</style>
      <p className="flex flex-col gap-x-8 gap-y-2 sm:flex-row sm:items-end">
        <span className="sr-only">{to}%</span>
        <span
          aria-hidden="true"
          className={cn(
            "count type-display flex-none proportional-nums sm:w-56",
            accent && "text-signal",
          )}
          style={{ "--to": to, animationName: `count-${to}` }}
        />
        <span className="max-w-120 text-[19px] leading-[1.45] text-ink-600 sm:pb-2">
          {children}
        </span>
      </p>
      <span className="flex gap-[3px] sm:gap-1.5" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => {
          const start = 18 + ((i - from) / (to - from)) * 24;
          return (
            <span key={i} className="relative h-12 flex-1 overflow-clip rounded-full bg-ink-100">
              {i < to && (
                <span
                  className={cn(
                    "absolute inset-0",
                    accent ? "bg-signal" : "bg-ink",
                    i >= from && "unit",
                  )}
                  style={
                    i >= from
                      ? {
                          "--a": `${start.toFixed(1)}%`,
                          "--b": `${(start + 5).toFixed(1)}%`,
                        }
                      : undefined
                  }
                />
              )}
            </span>
          );
        })}
      </span>
    </div>
  );
}

export function Numbers() {
  return (
    <section>
      <Container className="flex flex-col gap-18 pt-12 pb-28">
        <Share from={18} to={41}>
          of Dutch companies now use AI. A year ago it was 18%.
        </Share>
        <Share from={0} to={37} accent>
          of organisations worldwide see it in their profit. The rest have
          tools, not results.
        </Share>
        <p className="text-[13px] text-ink-600">
          CBS, provisional figures, November 2026. McKinsey, The State of AI,
          2026.
        </p>
      </Container>
    </section>
  );
}
