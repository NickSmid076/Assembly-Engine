import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { ModuleMark } from "@/components/ui/module-mark";
import { Mat } from "@/components/ui/window";

/** Left-aligned opening of a page: headline, one line of text, buttons, then the demo on its mat. */
export function PageHero({
  title,
  text,
  actions,
  stageId = "demo",
  children,
}: {
  title: string;
  text: ReactNode;
  actions?: ReactNode;
  stageId?: string;
  children?: ReactNode;
}) {
  return (
    <section id="top">
      <Container className="flex flex-col items-start gap-6 pt-16 pb-14">
        <h1 className="type-display max-w-260">
          <Words>
            {title}
            <ModuleMark />
          </Words>
        </h1>
        <p className="max-w-150 text-[19px] leading-[1.5] text-ink-600">
          {text}
        </p>
        {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
      </Container>
      {children && (
        <Mat id={stageId} className="px-3 py-3 sm:px-6 sm:py-14">
          {children}
        </Mat>
      )}
    </section>
  );
}
