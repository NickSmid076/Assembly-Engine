import type { ReactNode } from "react";
import { Words } from "@/components/ui/kinetic";
import { ModuleMark } from "@/components/ui/module-mark";
import { Mat } from "@/components/ui/window";

/** Opening of a page whose job is a form: the headline and the form side by side on the mat. */
export function FormHero({
  title,
  text,
  form,
  children,
}: {
  title: string;
  text: ReactNode;
  form: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id="top" className="sm:pt-3">
      <Mat className="grid items-start gap-x-16 gap-y-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col items-start gap-6 lg:sticky lg:top-28">
          <h1 className="type-display">
            <Words>
              {title}
              <ModuleMark />
            </Words>
          </h1>
          <p className="max-w-120 text-[19px] leading-[1.5] text-ink-700">
            {text}
          </p>
          {children}
        </div>
        {form}
      </Mat>
    </section>
  );
}
