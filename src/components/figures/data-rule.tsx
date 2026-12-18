import { PolicyStage } from "@/components/shared/policy-stage";
import { FigCaption } from "./fig";

/** A green, amber and red rule for what may go into which tool. */
export function DataRule() {
  return (
    <figure className="flex flex-col gap-4">
      <PolicyStage
        speaker="The rule says"
        situations={[
          [
            "A general question about VAT",
            "Fine",
            "No client in sight. Any approved tool will do.",
            "good",
          ],
          [
            "A text with every client detail removed",
            "Fine",
            "Check it twice. A rare sector or an exact amount can still give someone away.",
            "good",
          ],
          [
            "An email thread with a client",
            "Our own tool",
            "Only in the approved tool, inside the firm’s own environment.",
            "check",
          ],
          [
            "A draft contract with names in it",
            "Our own tool",
            "Only in the approved tool, inside the firm’s own environment.",
            "check",
          ],
          [
            "A copy of a passport",
            "Never",
            "Identity documents do not go into an AI tool without a partner’s approval.",
            "stop",
          ],
          [
            "A password or login code",
            "Never",
            "Not in an AI tool, and not in an email either.",
            "stop",
          ],
        ]}
        note="Example policy. Adapt it to your own firm."
      />
      <FigCaption caption="Free versions of public chatbots are not approved tools for the amber and red cases. A one-page rule like this follows the regulator’s advice to record which data may go into AI." />
    </figure>
  );
}
