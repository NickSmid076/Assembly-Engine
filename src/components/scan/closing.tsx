import { ArrowUp } from "lucide-react";
import { Closing as Last } from "@/components/shared/closing";
import { ButtonLink } from "@/components/ui/button";

export function Closing() {
  return (
    <Last
      title="Ready when you are. It takes two minutes to request."
      text="Fill in five fields, pick a time, and you have a call in the calendar."
    >
      <ButtonLink size="lg" href="#top">
        Back to the form
        <ArrowUp aria-hidden size={18} />
      </ButtonLink>
    </Last>
  );
}
