import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { Polder } from "@/components/ui/polder";

/** The same polder as the hero, at the end of the week. It dissolves into the footer. */
export function Closing() {
  return (
    <section id="scan" className="relative isolate overflow-clip">
      <Container className="flex flex-col items-start gap-6 pt-28 pb-4">
        <h2 className="type-display max-w-220">
          <Words>Give your team its Friday afternoon back.</Words>
        </h2>
        <p className="max-w-130 text-[19px] leading-[1.5] text-ink-600">
          Start with the free AI and Data Readiness Scan: 45 minutes, a written
          report, no obligation.
        </p>
        <ButtonLink size="lg" href="/free-ai-scan">
          Free AI scan
          <ArrowRight aria-hidden size={18} />
        </ButtonLink>
      </Container>
      <div className="relative h-[clamp(360px,42vw,640px)]">
        <div className="absolute inset-x-0 bottom-0 h-24 bg-ink" />
        <Polder
          className="inset-0"
          evening
          land={210}
          millAt={-0.3}
          fade={0.36}
          fadeBottom={0.16}
        />
      </div>
    </section>
  );
}
