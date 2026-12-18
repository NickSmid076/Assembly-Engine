import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { LeaveOutStage } from "./leave-out-stage";

export function LeaveOut() {
  return (
    <section>
      <Container className="grid items-center gap-x-16 gap-y-12 py-28 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h2 className="type-title">
            <Words>Three things to leave out.</Words>
          </h2>
          <p className="max-w-130 text-[18px] leading-[1.55] text-ink-600">
            To answer a question we never need client files, passwords or
            identity documents. Please keep them out of email and forms, ours
            and anyone else’s.
          </p>
          <p className="max-w-130 text-[18px] leading-[1.55] text-ink-600">
            If a project starts, access is arranged inside your own tenant:
            opened by you, for a set time, and logged.
          </p>
        </div>
        <LeaveOutStage />
      </Container>
    </section>
  );
}
