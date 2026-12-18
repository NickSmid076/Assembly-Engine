import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { SoftwareStage } from "./software-stage";

export function Software() {
  return (
    <section id="software">
      <Container className="flex flex-col gap-6 py-24">
        <h2 className="type-title max-w-200">
          <Words>Built around the software you already run.</Words>
        </h2>
        <p className="max-w-165 text-[18px] leading-[1.55] text-ink-600">
          No new system for your team to learn. The agent reads from the tools
          they open every morning and hands the work back where they already
          look.
        </p>
        <div className="mt-6">
          <SoftwareStage />
        </div>
        <p className="mt-2 max-w-165 text-[16px] leading-[1.5] text-ink-600">
          Which connections are possible at your firm is checked in the free
          scan, before you pay anything. Other packages on request.
        </p>
      </Container>
    </section>
  );
}
