import { ArrowRight } from "lucide-react";
import { AgentWindow } from "@/components/shared/agent-window";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { ModuleMark } from "@/components/ui/module-mark";
import { Polder } from "@/components/ui/polder";
import { HOME_SCENES } from "@/lib/agent-scenes";

export function Hero() {
  return (
    <section className="relative isolate overflow-clip" id="top">
      <Polder
        className="inset-x-0 top-92 bottom-0 -z-10"
        land={230}
        millAt={0.15}
        millFar={200}
        fade={0.28}
      />
      <Container className="flex flex-col items-start gap-6 pt-16 pb-12">
        <h1 className="type-display">
          <Words>
            The work nobody was hired for, handled
            <ModuleMark />
          </Words>
        </h1>
        <p className="max-w-140 text-[19px] leading-[1.5] text-ink-600">
          Custom agents and automation inside your own, secured Microsoft
          cloud. And websites that get your firm found, on Google and in AI
          answers.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink size="lg" href="/free-ai-scan">
            Free AI scan
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#demo">
            Watch the agent work
          </ButtonLink>
        </div>
      </Container>
      <Container className="pb-96" id="demo">
        <AgentWindow scenes={HOME_SCENES} role="office manager" />
      </Container>
    </section>
  );
}
