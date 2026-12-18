import { Hero } from "@/components/agents/hero";
import { Anatomy } from "@/components/agents/anatomy";
import { Fit } from "@/components/agents/fit";
import { Pricing } from "@/components/agents/pricing";
import { Faq } from "@/components/agents/faq";
import { Closing } from "@/components/agents/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Back-Office Agents",
  "An AI agent does the routine steps of one office task. Your team approves the result before anything goes out.",
  "/services/back-office-agents",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Anatomy />
      <Fit />
      <Pricing />
      <Faq />
      <Closing />
    </>
  );
}
