import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { HeroStage } from "./hero-stage";

export function Hero() {
  return (
    <PageHero
      title="A website that brings in work"
      text="Fixes for the site you have, a new one when it is time, and the work that gets it found: on Google, in AI answers and through ads."
      actions={
        <>
          <ButtonLink size="lg" href="/contact">
            Talk about your website
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#packages">
            See the four packages
          </ButtonLink>
        </>
      }
    >
      <HeroStage />
    </PageHero>
  );
}
