import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { Pin } from "@/components/ui/pin";
import { PolicyStage } from "./policy-stage";

export function Policy() {
  return (
    <section id="policy">
      <Pin steps={6}>
        <Container className="flex flex-col gap-6 py-24">
          <h2 className="type-title max-w-190">
            <Words>“Can I use AI for this?” One page answers it.</Words>
          </h2>
          <p className="max-w-160 text-[18px] leading-[1.55] text-ink-600">
            A policy only works if someone can check it in ten seconds. Try a
            few situations.
          </p>
          <PolicyStage />
        </Container>
      </Pin>
    </section>
  );
}
