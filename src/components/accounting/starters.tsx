import { Starters as Tiles } from "@/components/shared/starters";

export function Starters() {
  return (
    <Tiles
      title="Three starters for your firm. €500 each."
      items={[
{
    service: "Custom Agents and Automation",
    title: "Chase one kind of document.",
    text: "An agent that requests one missing document type from your clients and tracks what has come in.",
    scope:
      "Scope: one document type, one client group, reminders approved by your team.",
  },
  {
    service: "Document Intelligence",
    title: "Read one kind of document.",
    text: "Purchase invoices, bank statements or payslips: one type read and filed automatically in the right folder.",
    scope:
      "Scope: one document type, your own folder structure, a weekly check on accuracy.",
  },
  {
    service: "AI Governance",
    title: "Agree the rules in a week.",
    text: "A one-page AI policy for your staff and a register of the AI tools your firm uses.",
    scope: "Scope: policy, register and a 45-minute team session.",
  },
      ]}
      example={{
        title: "Annual statements",
        rows: [
          ["Client 0388", "received", "success"],
          ["Client 0412", "reminder to approve", "warning"],
          ["Client 0421", "received", "success"],
          ["Client 0431", "reminder sent", "muted"],
        ],
      }}
      note="The €500 counts toward a full build if you continue within 60 days. Custom-built in code, always with a person in control."
    />
  );
}
