import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { FeaturedTiles } from "./featured-tiles";

export function Hero() {
  return (
    <PageHero
      title="Practical notes on AI at the office"
      text="Short pieces for firms that run on documents: what to hand over, what to leave alone and what the rules say."
      stageId="featured"
      actions={
        <>
          <ButtonLink size="lg" href="#newsletter">
            Get one note a month
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#articles">
            Browse all articles
          </ButtonLink>
        </>
      }
    >
      <div className="grid items-center gap-x-16 gap-y-10 px-3 py-8 sm:px-0 sm:py-2 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col items-start gap-5 lg:order-last">
          <h2 className="text-[length:clamp(30px,3.4vw,48px)] leading-[1.06] font-medium tracking-[-0.045em]">
            What not to automate, and where AI still needs a person
          </h2>
          <p className="text-[18px] leading-[1.55] text-ink-700">
            Most advice is about what to hand over. This is the other list: the
            work that should stay with your people, and a three-question test to
            tell the difference.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <ButtonLink
              variant="outline"
              size="lg"
              href="/insights/what-not-to-automate"
            >
              Read the article
              <ArrowRight aria-hidden size={18} />
            </ButtonLink>
            <span className="text-[15px] text-ink-600">Guide, 7 min read</span>
          </div>
        </div>
        <FeaturedTiles />
      </div>
    </PageHero>
  );
}
