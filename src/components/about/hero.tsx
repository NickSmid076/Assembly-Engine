import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <PageHero
      title="One person. Built to be replaceable"
      text="Assembly Engine is Nick Smid, in Breda. Every project is set up so your firm never depends on me being available."
      stageId="continuity"
      actions={
        <>
          <ButtonLink size="lg" href="/free-ai-scan">
            Free AI scan
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#nick">
            Meet Nick
          </ButtonLink>
        </>
      }
    >
      <HeroStage />
    </PageHero>
  );
}
