import { TwoLists } from "@/components/shared/two-lists";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";

export function Fit() {
  return (
    <section>
      <Container className="flex flex-col gap-12 py-28">
        <h2 className="type-title max-w-190">
          <Words>What an agent is good at, and what stays with people.</Words>
        </h2>
        <TwoLists
          lists={[
            {
              title: "Hand it over",
              tone: "success",
              items: [
                [
                  "Chasing missing documents",
                  "Same steps every week, and easy to check.",
                ],
                [
                  "Coding purchase invoices",
                  "The agent proposes, a colleague confirms the unsure ones.",
                ],
                [
                  "Sorting a shared inbox",
                  "Recognise, name and file. Unclear items go to a person.",
                ],
                [
                  "Preparing a file for review",
                  "Compare, list the differences, hand over a clean file.",
                ],
              ],
            },
            {
              title: "Keep it with a person",
              tone: "warning",
              items: [
                [
                  "Advice and judgement",
                  "The agent prepares the file. Your professional decides.",
                ],
                [
                  "Difficult client conversations",
                  "A draft can help. The call is yours.",
                ],
                [
                  "Anything that needs a signature",
                  "Nothing is signed or filed with an authority by software.",
                ],
                [
                  "Work that happens twice a year",
                  "Building it costs more than it saves.",
                ],
              ],
            },
          ]}
        />
      </Container>
    </section>
  );
}
