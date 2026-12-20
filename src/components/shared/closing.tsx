import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Words } from "@/components/ui/kinetic";
import { Pebbles } from "@/components/ui/pebbles";
import { Mat } from "@/components/ui/window";

/** Last word of a page. Without `children` it offers the scan and the sample report. */
export function Closing({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <section id="scan" className="pb-3">
      <Mat className="relative flex flex-col items-start gap-6 py-20 sm:py-28">
        <Pebbles className="absolute top-1/2 right-6 h-[115%] w-[34%] -translate-y-1/2 max-lg:hidden" />
        <h2 className="type-display max-w-200">
          <Words>{title}</Words>
        </h2>
        <p className="max-w-130 text-[19px] leading-[1.5] text-ink-700">
          {text}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {children ?? (
            <>
              <ButtonLink size="lg" href="/free-ai-scan">
                Free AI scan
                <ArrowRight aria-hidden size={18} />
              </ButtonLink>
              <ButtonLink variant="outline" size="lg" href="/sample-report">
                Read a sample report
              </ButtonLink>
            </>
          )}
        </div>
      </Mat>
    </section>
  );
}
