import { TwoLists } from "@/components/shared/two-lists";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

export function Scope() {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-24">
        <h2 className="type-title">
          <Words>What it is, and what it is not.</Words>
        </h2>
        <TwoLists
          lists={[
            {
              title: "It is",
              tone: "success",
              items: [
                ["One call with the person who would build it"],
                ["A written report you keep"],
                ["An honest answer, including “not worth it yet”"],
              ],
            },
            {
              title: "It is not",
              tone: "warning",
              items: [
                ["A sales demo"],
                ["Access to your systems. We need none"],
                ["A commitment to anything"],
              ],
            },
          ]}
        />
        <p className="max-w-165 text-[16px] leading-[1.55] text-ink-600">
          We do four scans a month, so each firm gets a report written for them.
          If the month is full, you are offered the first slot of the next one.
        </p>
      </Container>
    </section>
  );
}
