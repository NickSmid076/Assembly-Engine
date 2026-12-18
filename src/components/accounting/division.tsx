import { Division as Rows } from "@/components/shared/division";
import { SampleReportLine } from "@/components/shared/sample-report-line";

const WORK: [string, string, string][] = [
  [
    "Document requests",
    "Sees what is missing per client, drafts the reminder and tracks what came in.",
    "Approves each reminder.",
  ],
  [
    "Annual accounts",
    "Compares the draft with the ledger and lists every difference and missing document.",
    "Reviews and signs off.",
  ],
  [
    "Purchase invoices",
    "Reads each invoice, proposes supplier and ledger, prepares the booking.",
    "Checks the ones it is unsure about.",
  ],
  [
    "Shared inbox",
    "Recognises, names and files each attachment with the right client.",
    "Handles what it flags as unclear.",
  ],
  [
    "Year-end checklist",
    "Ticks off what is complete per client as documents arrive.",
    "Decides who to chase first.",
  ],
  [
    "AI rules",
    "Drafts a one-page policy and a register from an interview with your team.",
    "Agrees and signs them.",
  ],
];

export function Division() {
  return (
    <Rows
      title="What leaves your desk. What stays yours."
      text="The agent does the preparation. The judgement, the review and the signature stay with your accountants."
      rows={WORK}
    >
      <SampleReportLine />
    </Rows>
  );
}
