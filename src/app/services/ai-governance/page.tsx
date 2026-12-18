import { Hero } from "@/components/governance/hero";
import { Policy } from "@/components/governance/policy";
import { Timeline } from "@/components/governance/timeline";
import { Deliverables } from "@/components/governance/deliverables";
import { Pricing } from "@/components/governance/pricing";
import { Faq } from "@/components/governance/faq";
import { Closing } from "@/components/governance/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "AI Governance",
  "A one-page AI policy, a register of the tools you use and a clear view of the EU AI Act.",
  "/services/ai-governance",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Policy />
      <Timeline />
      <Deliverables />
      <Pricing />
      <Faq />
      <Closing />
    </>
  );
}
