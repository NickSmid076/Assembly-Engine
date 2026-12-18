import { Pin } from "@/components/ui/pin";
import { AgendaStage } from "./agenda-stage";

export function Agenda() {
  return (
    <section>
      <Pin steps={4}>
        <AgendaStage />
      </Pin>
    </section>
  );
}
