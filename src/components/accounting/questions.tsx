import { AssemblyStory } from "@/components/shared/assembly-story";

export function Questions() {
  return (
    <AssemblyStory
      id="march"
      title="What your office says in March, and what it turns into."
      chapters={[
        {
          question: "She still hasn’t sent her annual statement.",
          answer:
            "The agent sees what is missing per client, drafts the reminder in Dutch and waits for your approval.",
          card: {
            head: "Reminder, client 0388",
            text: "Goedemorgen, we missen uw jaaropgave nog. Kunt u die deze week sturen? Dan kunnen wij uw aangifte op tijd afronden.",
            stamp: "Approved by Marit",
          },
        },
        {
          question: "Who is going through the shared inbox today?",
          answer:
            "Attachments are recognised, named and filed in the right client folder before anyone opens the mail.",
          card: {
            head: "Shared inbox, this morning",
            rows: [
              ["Payslip", "0421 / Payroll"],
              ["Invoice 2026-1184", "0388 / Purchase invoices"],
              ["Lease contract", "0412 / Contracts"],
            ],
            stamp: "Filed",
          },
        },
        {
          question: "Do these annual accounts match the ledger?",
          answer:
            "The agent compares the draft with the books, lists every difference and missing document, and hands your accountant a prepared file to review.",
          card: {
            head: "Draft accounts, client 0412",
            rows: [
              ["Debtors", "€1,240 difference"],
              ["Bank statement, December", "Missing"],
              ["VAT", "Matches"],
            ],
            stamp: "Ready to review",
          },
        },
        {
          question: "Where are we with the year-end files?",
          answer:
            "One checklist per client that fills itself in as documents arrive, so you see who is ready and who is not.",
          card: {
            head: "Year-end files",
            rows: [
              ["Client 0388", "9 of 9 received"],
              ["Client 0412", "7 of 9 received"],
              ["Client 0421", "4 of 9 received"],
            ],
            stamp: "One ready, two waiting",
          },
        },
      ]}
    />
  );
}
