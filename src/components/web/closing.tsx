import { ArrowRight } from "lucide-react";
import { Closing as Last } from "@/components/shared/closing";
import { ButtonLink } from "@/components/ui/button";

export function Closing() {
  return (
    <Last
      title="Is your website bringing in work?"
      text="Send the address and say what bothers you. You get a plain answer and a fixed price before anything starts."
    >
      <ButtonLink size="lg" href="/contact">
        Talk about your website
        <ArrowRight aria-hidden size={18} />
      </ButtonLink>
      <ButtonLink variant="outline" size="lg" href="#packages">
        See the four packages
      </ButtonLink>
    </Last>
  );
}
