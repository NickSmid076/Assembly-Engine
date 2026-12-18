import { HubStage } from "@/components/shared/hub-stage";

export function SoftwareStage() {
  return (
    <HubStage
      title="Your systems, your agent, your team’s desk"
      sources={[
        {
          name: "Outlook",
          sub: "Shared inbox",
          out: 0,
          text: "Reads the shared inbox and sees what each client has sent.",
        },
        {
          name: "SharePoint",
          sub: "Client folders",
          out: 1,
          text: "Opens the client folder and the draft annual accounts.",
        },
        {
          name: "Exact Online",
          sub: "Read-only by default",
          out: 1,
          text: "Pulls the trial balance, read-only, and compares it with the draft.",
        },
        {
          name: "Twinfield",
          sub: "Read-only by default",
          out: 2,
          text: "Looks up supplier and ledger for each purchase invoice.",
        },
        {
          name: "Nmbrs",
          sub: "Payroll documents",
          out: 0,
          text: "Checks which payslips are still missing for the return.",
        },
      ]}
      results={[
        ["Reminder", "Ready for you to approve"],
        ["Annual accounts file", "Ready for review"],
        ["Invoice bookings", "Ready to check and book"],
      ]}
    />
  );
}
