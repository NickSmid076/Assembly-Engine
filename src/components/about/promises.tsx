import { Pin } from "@/components/ui/pin";
import { Sheet } from "@/components/ui/window";
import { PromisesStage } from "./promises-stage";

export function Promises() {
  return (
    <section>
      <Sheet tone="ink">
        <Pin steps={4}>
          <PromisesStage />
        </Pin>
      </Sheet>
    </section>
  );
}
