import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { ServicesStage } from "./services-stage";

export function Services() {
  return (
    <section id="services">
      <Container className="flex flex-col gap-12 py-24">
        <h2 className="type-title max-w-190">
          <Words>Four ways to start. Each one starts small.</Words>
        </h2>
        <ServicesStage />
      </Container>
    </section>
  );
}
