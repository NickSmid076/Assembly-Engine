import { Pin } from "@/components/ui/pin";
import { StepsStage } from "./steps-stage";

export function Steps() {
  return (
    <section>
      <Pin steps={4}>
        <StepsStage />
      </Pin>
    </section>
  );
}
