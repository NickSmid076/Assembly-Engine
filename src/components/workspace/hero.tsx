import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <PageHero
      title="Ask your files anything, privately"
      text="A private assistant that answers from your own procedures and client files, and reads incoming documents for you."
      actions={
        <>
          <ButtonLink size="lg" href="/free-ai-scan">
            Free AI scan
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#documents">
            See it read a document
          </ButtonLink>
        </>
      }
    >
      <HeroStage />
    </PageHero>
  );
}
