import { Pricing as Prices } from "@/components/shared/pricing";

const ROWS = [
  {
    price: "€500",
    when: "1 to 3 weeks",
    name: "Starter: one task",
    text: "One routine task automated in your own environment, with approval built in. Counts toward a full build within 60 days.",
  },
  {
    price: "Fixed",
    when: "quoted in writing",
    name: "Full build",
    text: "The complete workflow across your systems, tested with your team, documented and handed over.",
  },
  {
    price: "From €250",
    when: "a month, stop any month",
    name: "Care and Run",
    text: "Monitoring, updates when your software changes, and small improvements.",
  },
];

export function Pricing() {
  return (
    <Prices
      title="What it costs, in three steps."
      rows={ROWS}
      note="Every build starts after a free scan, so the price is based on your real situation."
    />
  );
}
