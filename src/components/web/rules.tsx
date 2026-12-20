import { Facts } from "@/components/shared/facts";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const RULES = [
  [
    "You own everything",
    "Domain, hosting, ad accounts and files are in your name. No lock-in.",
  ],
  [
    "Built to be found",
    "Technical SEO and structured data are part of every build, not an extra.",
  ],
  [
    "Measured, not guessed",
    "Speed, accessibility and enquiries are checked before and after.",
  ],
  [
    "One person, start to finish",
    "You talk to the person who designs and builds it.",
  ],
] as const;

export function Rules() {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-24">
        <h2 className="type-title">
          <Words>Four rules, whichever package you pick.</Words>
        </h2>
        <Facts items={[...RULES]} className="lg:grid-cols-4 lg:gap-x-10" />
      </Container>
    </section>
  );
}
