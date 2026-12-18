import { AssemblyStory } from "@/components/shared/assembly-story";

export function Questions() {
  return (
    <AssemblyStory
      id="home"
      title="Three questions your office hears every week, and what they turn into."
      chapters={[
        {
          question: "Did they send the signed form yet?",
          answer:
            "A reminder your agent drafts in your tone. You approve it with one click.",
          card: {
            head: "Reminder, client 0412",
            text: "Hi Femke, we are still missing your signed onboarding form. Could you send it before Thursday? Then we can start on time.",
            stamp: "Approved by Marit",
          },
        },
        {
          question: "Which client is this attachment for?",
          answer:
            "Documents filed in the right client folder, with the figures already read.",
          card: {
            head: "Clients / 0412 / Contracts",
            rows: [
              ["Document", "Lease contract"],
              ["Term", "5 years"],
              ["Notice period", "6 months"],
            ],
            stamp: "Filed",
          },
        },
        {
          question: "Can I paste this into ChatGPT?",
          answer:
            "A one-page AI policy your team actually reads, and a private assistant that makes the question unnecessary.",
          card: {
            head: "AI policy, one page",
            rows: [
              ["Rewrite an email", "Yes"],
              ["Payroll in a free chatbot", "No"],
              ["Client files", "Private assistant only"],
            ],
            stamp: "Everyone knows",
          },
        },
      ]}
    />
  );
}
