import { PriceRows } from "@/components/shared/price-rows";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const STEPS = [
  {
    price: "Free",
    when: "45 minutes",
    name: "AI and Data Readiness Scan",
    text: "One call and a short written report: where AI saves time at your firm, and whether your data is ready.",
  },
  {
    price: "€500",
    when: "1 to 3 weeks",
    name: "Starter",
    text: "One task, one document type or one policy, working in your own environment.",
  },
  {
    price: "Fixed",
    when: "4 to 12 weeks, price up front",
    name: "Full build",
    text: "The complete workflow, tested with your team, documented and handed over.",
  },
  {
    price: "Monthly",
    when: "after go-live",
    name: "Care and Run",
    text: "Monitoring, updates and small improvements, so it keeps working as your firm changes.",
  },
];

export function Process() {
  return (
    <section id="prices">
      <Container className="flex flex-col gap-12 py-28">
        <h2 className="type-title">
          <Words>From first call to a system that runs.</Words>
        </h2>
        <PriceRows rows={STEPS} />
      </Container>
    </section>
  );
}
