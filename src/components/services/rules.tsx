import { Facts } from "@/components/shared/facts";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

const RULES = [
  [
    "It runs in your own tenant",
    "The agent, the AI model and the logs sit inside your Microsoft 365 or Azure, in the EU. We hold no client data.",
  ],
  [
    "A person approves",
    "Nothing goes to a client, a supplier or your books without a colleague saying yes.",
  ],
  [
    "The price is fixed in writing",
    "You know the amount before work starts. No hourly meter running.",
  ],
  [
    "You own what we build",
    "Code, documentation and accounts are in your firm’s name from day one.",
  ],
] as const;

export function Rules() {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-24">
        <h2 className="type-title">
          <Words>Four rules for everything built with AI.</Words>
        </h2>
        <Facts items={[...RULES]} className="lg:grid-cols-4 lg:gap-x-10" />
      </Container>
    </section>
  );
}
