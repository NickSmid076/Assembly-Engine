import { Pin } from "@/components/ui/pin";
import { Sheet } from "@/components/ui/window";
import { AfterStage } from "./after-stage";

export function After() {
  return (
    <section className="pt-3">
      <Sheet tone="ink">
        <Pin steps={4}>
          <AfterStage />
        </Pin>
      </Sheet>
    </section>
  );
}
