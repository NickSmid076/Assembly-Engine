import { AgentWindow } from "@/components/shared/agent-window";
import { AssemblyStory } from "@/components/shared/assembly-story";
import { Closing } from "@/components/shared/closing";
import { Division } from "@/components/shared/division";
import { Faq } from "@/components/shared/faq";
import { HubStage } from "@/components/shared/hub-stage";
import { PageHero } from "@/components/shared/page-hero";
import { Pricing } from "@/components/shared/pricing";
import { SampleReportLine } from "@/components/shared/sample-report-line";
import { ScanActions } from "@/components/shared/scan-actions";
import { Starters } from "@/components/shared/starters";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { PROFESSIONAL_SCENES } from "@/lib/agent-scenes";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "AI for professional services firms",
  "Clear rules for the AI your team already uses, then agents for questionnaires, timesheets and proposals. For consultancies, engineers, recruiters and agencies.",
  "/industries/professional-services",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="AI you can explain to your clients"
        text="For consultancies, engineers, recruiters and agencies. First clear rules for the AI your team already uses, then agents for the work around the client work."
        actions={<ScanActions href="#work" label="See who does what" />}
      >
        <AgentWindow scenes={PROFESSIONAL_SCENES} role="operations manager" />
      </PageHero>

      <AssemblyStory
        id="monday"
        title="What gets asked on a Monday, and what it turns into."
        chapters={[
          {
            question: "A client wants to know how we use AI.",
            answer:
              "You send the register and the one-page policy. They list each tool, what it may touch and who decided that.",
            card: {
              head: "AI register, page 1",
              rows: [
                ["Copilot in Microsoft 365", "Allowed, with rules"],
                ["Meeting note-taker", "Ask the client first"],
                ["Free public chatbot", "Replaced"],
              ],
              stamp: "Ready to share",
            },
          },
          {
            question: "Who fills in this security questionnaire?",
            answer:
              "The agent drafts each answer from your own policies and adds the source. Your security lead checks and sends it.",
            card: {
              head: "Questionnaire, 42 questions",
              rows: [
                ["Drafted with a source", "41"],
                ["Evidence too old", "1"],
                ["Sent without review", "0"],
              ],
              stamp: "Ready to review",
            },
          },
          {
            question: "Why are the December invoices not out yet?",
            answer:
              "Hours are compared with the agreement per project. You only look at the ones that do not add up.",
            card: {
              head: "Invoice proposals, December",
              rows: [
                ["Project 2201", "Matches"],
                ["Project 2210", "6 hours unclear"],
                ["Project 2214", "Matches"],
              ],
              stamp: "Two ready, one question",
            },
          },
          {
            question: "Did we not write this proposal before?",
            answer:
              "A private assistant searches your own proposals and reports, and shows the page each answer came from.",
            card: {
              head: "Found in your own files",
              text: "Three earlier proposals describe a warehouse audit. The closest match is 2025-071, pages 4 to 9.",
              stamp: "Source attached",
            },
          },
        ]}
      />

      <Division
        title="The client work stays yours. The rest can move."
        text="The agent collects, compares and prepares. Advice, rates and anything a client reads stay with your people."
        rows={[
          [
            "Security questionnaires",
            "Drafts each answer from your own policies and names the source.",
            "Checks the answers and sends them.",
          ],
          [
            "Timesheets to invoices",
            "Compares hours with the agreement and prepares a proposal per project.",
            "Decides on the unclear hours.",
          ],
          [
            "Earlier proposals",
            "Finds comparable work and points out what is outdated.",
            "Writes the offer and sets the rate.",
          ],
          [
            "Onboarding",
            "Tracks which documents are in and drafts the reminder.",
            "Approves each reminder.",
          ],
          [
            "AI rules",
            "Drafts a one-page policy and a register from an interview with your team.",
            "Agrees and signs them.",
          ],
        ]}
      >
        <SampleReportLine />
      </Division>

      <section id="software">
        <Container className="flex flex-col gap-6 py-24">
          <h2 className="type-title max-w-200">
            <Words>One agent between the systems that never talked.</Words>
          </h2>
          <p className="max-w-165 text-[18px] leading-[1.55] text-ink-600">
            Project hours in one place, agreements in another, invoices in a
            third. The agent reads from each and hands your team one prepared
            result.
          </p>
          <div className="mt-6">
            <HubStage
              title="Your systems, your agent, your team’s desk"
              sources={[
                {
                  name: "Outlook",
                  sub: "Shared inbox",
                  out: 0,
                  text: "Picks up a questionnaire that a client sent this morning.",
                },
                {
                  name: "SharePoint",
                  sub: "Policies and project folders",
                  out: 0,
                  text: "Finds the policy that answers each question.",
                },
                {
                  name: "Project system",
                  sub: "Read-only by default",
                  out: 1,
                  text: "Collects the hours booked on each project.",
                },
                {
                  name: "CRM",
                  sub: "Read-only by default",
                  out: 1,
                  text: "Looks up the rate and the budget that were agreed.",
                },
                {
                  name: "HR system",
                  sub: "Read-only by default",
                  out: 2,
                  text: "Checks which onboarding documents are still missing.",
                },
              ]}
              results={[
                ["Questionnaire", "Ready for review"],
                ["Invoice proposals", "Ready to approve"],
                ["Onboarding file", "Complete, or a reminder"],
              ]}
            />
          </div>
          <p className="mt-2 max-w-165 text-[16px] leading-[1.5] text-ink-600">
            Which connections are possible with your systems is checked in the
            free scan, before you pay anything.
          </p>
        </Container>
      </section>

      <Starters
        title="Start with the rules. Three starters, €500 each."
        items={[
          {
            service: "AI Governance",
            title: "Agree the rules in a week.",
            text: "A one-page AI policy and a register of the tools your firm uses, so the next client who asks gets a clear answer.",
            scope: "Scope: policy, register and a 45-minute team session.",
          },
          {
            service: "Microsoft Cloud and Security",
            title: "Ask your own files.",
            text: "A private assistant on one source, such as your proposals or your handbook, with the page it used.",
            scope:
              "Scope: one source, one team, answers with a link to the document.",
          },
          {
            service: "Custom Agents and Automation",
            title: "Hand over one task.",
            text: "One routine job, such as onboarding documents or timesheet checks, with approval built in.",
            scope: "Scope: one task, one team, every result approved by you.",
          },
        ]}
        example={{
          title: "AI register",
          rows: [
            ["Copilot in Microsoft 365", "allowed, with rules", "success"],
            ["Meeting note-taker", "ask the client first", "warning"],
            ["Private assistant", "allowed", "success"],
            ["Translation website", "under review", "muted"],
          ],
        }}
        note="The €500 counts toward a full build if you continue within 60 days. Custom-built in code, always with a person in control."
      />

      <Pricing
        title="How a first project goes at your firm."
        rows={[
          {
            price: "Free",
            when: "45 minutes",
            name: "A call and a written report",
            text: "We look at the AI already in use and at one or two tasks that cost your team the most time. You keep the report either way.",
          },
          {
            price: "€500",
            when: "1 to 3 weeks",
            name: "One starter, live",
            text: "The rules on paper, or one task running in your own environment. Your IT manager sees the design first.",
          },
          {
            price: "You decide",
            when: "no obligation",
            name: "Expand, or stop there",
            text: "If it saves time, we agree a fixed price for the full workflow. If it does not, you have lost very little.",
          },
        ]}
      />

      <Faq
        title="Questions from operations and IT."
        items={[
          [
            "We already have Copilot. What does this add?",
            "Copilot helps one person with one document. An agent carries a task across several systems and stops for approval. The two work side by side, and the policy covers both.",
          ],
          [
            "Can our IT partner stay involved?",
            "Yes, and that works best. They keep managing your Microsoft environment. We build inside it, document what we did and hand it over.",
          ],
          [
            "What do we tell clients about their data?",
            "That it stays in your own Microsoft 365 or Azure tenant, in the EU, and that a person approves what goes out. The register lets you show it.",
          ],
          [
            "Are we tied to one AI model?",
            "No. The model can be swapped, and the code and documentation are in your firm’s name from day one.",
          ],
        ]}
      />

      <Closing
        title="Start with what your team already uses."
        text="The free AI and Data Readiness Scan takes 45 minutes. You get a written report on where AI would save your firm time, and you keep it whether or not we work together."
      />
    </>
  );
}
