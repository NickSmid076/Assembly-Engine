import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { ServicesStage } from "./services-stage";

export function Services() {
  return (
    <section id="services">
      <Container className="flex flex-col gap-12 py-24">
        <h2 className="type-title max-w-190">
          <Words>Three ways to start, each from €500.</Words>
        </h2>
        <ServicesStage />
      </Container>
    </section>
  );
}
