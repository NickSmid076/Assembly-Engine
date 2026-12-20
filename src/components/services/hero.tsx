import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <PageHero
      title="Pick the work you want gone"
      text="Custom agents and automation, a secured Microsoft workspace, clear AI rules, and a website that gets your firm found."
      actions={
        <>
          <ButtonLink size="lg" href="/free-ai-scan">
            Free AI scan
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#compare">
            Help me choose
          </ButtonLink>
        </>
      }
    >
      <HeroStage />
    </PageHero>
  );
}
