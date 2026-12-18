import { Pin } from "@/components/ui/pin";
import { Sheet } from "@/components/ui/window";
import { AnatomyStage } from "./anatomy-stage";

export function Anatomy() {
  return (
    <section id="anatomy" className="pt-3">
      <Sheet tone="ink">
        <Pin steps={6}>
          <AnatomyStage />
        </Pin>
      </Sheet>
    </section>
  );
}
