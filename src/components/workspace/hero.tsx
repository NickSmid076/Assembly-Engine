import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <PageHero
      title="Your Microsoft workspace, built and secured"
      text="A custom Microsoft 365 and Azure workspace: a private assistant that answers from your own files, with the cloud infrastructure and security underneath set up properly."
      actions={
        <>
          <ButtonLink size="lg" href="/free-ai-scan">
            Free AI scan
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#security">
            See a security check
          </ButtonLink>
        </>
      }
    >
      <HeroStage />
    </PageHero>
  );
}
