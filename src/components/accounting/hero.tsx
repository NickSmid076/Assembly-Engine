import { ArrowRight } from "lucide-react";
import { AgentWindow } from "@/components/shared/agent-window";
import { PageHero } from "@/components/shared/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { ACCOUNTING_SCENES } from "@/lib/agent-scenes";

export function Hero() {
  return (
    <PageHero
      title="Busy season without the late evenings"
      text="AI agents that chase missing documents, prepare annual accounts for review and process invoices. Your team approves every step."
      actions={
        <>
          <ButtonLink size="lg" href="#scan">
            Free AI scan
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
          <ButtonLink variant="outline" size="lg" href="#demo">
            See it on your kind of work
          </ButtonLink>
        </>
      }
    >
      <AgentWindow scenes={ACCOUNTING_SCENES} role="assistant accountant" />
    </PageHero>
  );
}
