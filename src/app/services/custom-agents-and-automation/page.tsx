import { Hero } from "@/components/agents/hero";
import { Anatomy } from "@/components/agents/anatomy";
import { Kinds } from "@/components/agents/kinds";
import { Fit } from "@/components/agents/fit";
import { Pricing } from "@/components/agents/pricing";
import { Faq } from "@/components/agents/faq";
import { Closing } from "@/components/agents/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Custom Agents and Automation",
  "Custom AI agents and automations built around your own systems and steps. Your team approves the result before anything goes out.",
  "/services/custom-agents-and-automation",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Kinds />
      <Anatomy />
      <Fit />
      <Pricing />
      <Faq />
      <Closing />
    </>
  );
}
