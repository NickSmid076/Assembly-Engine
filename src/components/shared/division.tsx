import type { ReactNode } from "react";
import { Words } from "@/components/ui/kinetic";
import { Mat } from "@/components/ui/window";

const cols = "grid gap-x-12 gap-y-2 md:grid-cols-[1.1fr_1.6fr_1.1fr]";

/** Who does what: the agent's part and the team's part, row by row on the dark sheet. */
export function Division({
  title,
  text,
  columns = ["Work", "The agent does", "Your team does"],
  rows,
  children,
}: {
  title: string;
  text: string;
  columns?: [string, string, string];
  rows: [work: string, agent: string, team: string][];
  children?: ReactNode;
}) {
  return (
    <section id="work">
      <Mat tone="ink" className="flex flex-col gap-14 py-28">
        <div className="flex flex-col gap-6">
          <h2 className="type-display max-w-220">
            <Words>{title}</Words>
          </h2>
          <p className="max-w-165 text-[18px] leading-[1.55] text-on-dark-muted">
            {text}
          </p>
        </div>
        <div
          role="table"
          aria-label={title}
        >
          <div
            role="row"
            className={`${cols} pb-4 text-[15px] text-on-dark-muted max-md:sr-only`}
          >
            {columns.map((c) => (
              <span key={c} role="columnheader">
                {c}
              </span>
            ))}
          </div>
          <div role="rowgroup" className="rvs">
            {rows.map(([work, agent, team]) => (
              <div
                key={work}
                role="row"
                className={`${cols} border-t border-white/16 py-6 md:items-baseline`}
              >
                <span
                  role="rowheader"
                  className="text-[24px] leading-[1.2] font-medium tracking-[-0.03em]"
                >
                  {work}
                </span>
                <p
                  role="cell"
                  className="max-w-110 text-[17px] leading-[1.5] text-on-dark-muted"
                >
                  {agent}
                </p>
                <p
                  role="cell"
                  className="text-[17px] leading-[1.5] font-medium"
                >
                  {team}
                </p>
              </div>
            ))}
          </div>
        </div>
        {children && (
          <p className="text-[16px] text-on-dark-muted">{children}</p>
        )}
      </Mat>
    </section>
  );
}
