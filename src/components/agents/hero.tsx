import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <PageHero
      title="Agents and automation, built around your work"
      text="Custom agents and automations for the routine steps in your office. They run inside your own systems and stop when a person needs to decide."
      actions={
        <>
          <ButtonLink size="lg" href="/free-ai-scan">
            Free AI scan
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#anatomy">
            Follow one task
          </ButtonLink>
        </>
      }
    >
      <HeroStage />
    </PageHero>
  );
}
