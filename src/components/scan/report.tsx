import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { ReportStage } from "./report-stage";

export function Report() {
  return (
    <section>
      <Container className="flex flex-col gap-6 py-28">
        <h2 className="type-title max-w-200">
          <Words>What lands in your inbox after the call.</Words>
        </h2>
        <p className="max-w-160 text-[18px] leading-[1.55] text-ink-600">
          A short report in plain language. Four parts, about three pages.
        </p>
        <div className="mt-6">
          <ReportStage />
        </div>
      </Container>
    </section>
  );
}
