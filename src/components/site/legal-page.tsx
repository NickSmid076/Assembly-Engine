import type { ReactNode } from "react";
import { Words } from "@/components/ui/kinetic";
import { ModuleMark } from "@/components/ui/module-mark";

/** Plain reading page for privacy and cookies. */
export function LegalPage({
  title,
  lead,
  updated,
  children,
}: {
  title: string;
  lead: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <article className="px-6 pt-16 pb-28">
      <div className="mx-auto flex max-w-240 flex-col gap-6">
        <h1 className="type-display">
          <Words>
            {title}
            <ModuleMark />
          </Words>
        </h1>
        <p className="max-w-170 text-[22px] leading-[1.5] text-ink-600">
          {lead}
        </p>
        <p className="text-[15px] text-ink-600">Last changed on {updated}</p>
      </div>
      <div className="prose pt-4">{children}</div>
    </article>
  );
}
