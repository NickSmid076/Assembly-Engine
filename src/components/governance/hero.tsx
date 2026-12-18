import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <PageHero
      title="AI rules your team will actually read"
      text="A one-page policy, a register of the AI tools in use and a plan for the EU AI Act. Short enough to be read."
      actions={
        <>
          <ButtonLink size="lg" href="/free-ai-scan">
            Free AI scan
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#policy">
            Try the policy
          </ButtonLink>
        </>
      }
    >
      <HeroStage />
    </PageHero>
  );
}
