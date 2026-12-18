import { ArrowRight } from "lucide-react";
import { AssemblyStory } from "@/components/shared/assembly-story";
import { Closing } from "@/components/shared/closing";
import { Division } from "@/components/shared/division";
import { Faq } from "@/components/shared/faq";
import { MoreLink } from "@/components/shared/more-link";
import { PageHero } from "@/components/shared/page-hero";
import { PolicyStage } from "@/components/shared/policy-stage";
import { Pricing } from "@/components/shared/pricing";
import { RegisterStage } from "@/components/shared/register-stage";
import { ScanActions } from "@/components/shared/scan-actions";
import { TwoLists } from "@/components/shared/two-lists";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { Pin } from "@/components/ui/pin";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "AI governance for healthcare",
  "An AI register, clear rules for staff and the right questions for your suppliers. For clinics and care organisations. We do not work with patient data.",
  "/industries/healthcare",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="Know every AI tool your care team uses"
        text="One register, clear rules for staff and the right questions for your suppliers. For clinics, practices and care organisations. We never need to see patient data."
        actions={<ScanActions href="#policy" label="Try the rules" />}
      >
        <RegisterStage
          title="AI register, Kliniek De Wilgen"
          dataLabel="Patient data"
          tools={[
            [
              "Speech-to-text reporting",
              "Consultation notes",
              "Yes, by contract",
              "allowed, clinician checks",
              "good",
            ],
            [
              "Free public chatbot",
              "Rewriting letters",
              "Sometimes pasted in",
              "stop and replace",
              "stop",
            ],
            [
              "Image analysis",
              "Second look at scans",
              "Yes, by contract",
              "ask the supplier",
              "check",
            ],
            [
              "Copilot in Microsoft 365",
              "Minutes, policy drafts",
              "Not allowed",
              "allowed, with rules",
              "good",
            ],
            [
              "Translation app",
              "Talking with patients",
              "Spoken out loud",
              "under review",
              "check",
            ],
            [
              "Roster assistant",
              "Planning shifts",
              "None, staff data only",
              "allowed",
              "good",
            ],
          ]}
          found="AI tools found in conversations with three teams"
          note="An example register for a fictional clinic. It lists tools and decisions, never patients."
        />
      </PageHero>

      <section>
        <Container className="flex flex-col gap-12 py-28">
          <h2 className="type-title max-w-200">
            <Words>We help you govern AI. We stay out of the patient file.</Words>
          </h2>
          <TwoLists
            lists={[
              {
                title: "What we do",
                tone: "success",
                items: [
                  [
                    "Map the AI in use",
                    "Per team, including the tools nobody reported.",
                  ],
                  [
                    "Write rules people can follow",
                    "One page, in the language of the ward and the front desk.",
                  ],
                  [
                    "Prepare the supplier questions",
                    "On data, risk class and who is responsible for what.",
                  ],
                  [
                    "Explain it to the team",
                    "One session, with room for the awkward questions.",
                  ],
                ],
              },
              {
                title: "What we do not do",
                tone: "warning",
                items: [
                  [
                    "Build on patient data",
                    "No agents, assistants or tests that touch a patient file.",
                  ],
                  [
                    "Support clinical decisions",
                    "Diagnosis, triage and treatment are outside our work.",
                  ],
                  [
                    "Sell you a reporting tool",
                    "Specialised suppliers do that. We help you keep an overview.",
                  ],
                  [
                    "Replace your privacy officer",
                    "They decide. We prepare the overview they need.",
                  ],
                ],
              },
            ]}
          />
        </Container>
      </section>

      <AssemblyStory
        id="rounds"
        title="What comes up in the hallway, and what it turns into."
        chapters={[
          {
            question: "Is anyone using ChatGPT for patient letters?",
            answer:
              "We ask each team, without blame. Every tool lands in one register with an owner and a decision.",
            card: {
              head: "Register, outpatient team",
              rows: [
                ["Tools reported before", "2"],
                ["Tools found", "6"],
                ["Without an owner", "0"],
              ],
              stamp: "Complete",
            },
          },
          {
            question: "What should we ask this supplier?",
            answer:
              "You get a short list of questions per tool, so the privacy officer and the buyer ask the same things.",
            card: {
              head: "Questions, image analysis",
              rows: [
                ["Where is the data stored?", "Answered"],
                ["Which risk class applies?", "Open"],
                ["Who checks the result?", "Answered"],
              ],
              stamp: "One question open",
            },
          },
          {
            question: "The board wants to know where we stand.",
            answer:
              "One page with the tools, the decisions and what is still open. It is updated when something changes.",
            card: {
              head: "AI overview for the board",
              text: "Six tools in use. Three allowed, two waiting for an answer, one replaced. Next review in March.",
              stamp: "Ready for the meeting",
            },
          },
        ]}
      />

      <section id="policy">
        <Pin steps={6}>
          <Container className="flex flex-col gap-6 py-24">
            <h2 className="type-title max-w-190">
              <Words>“May I use AI for this?” Answered between two patients.</Words>
            </h2>
            <p className="max-w-160 text-[18px] leading-[1.55] text-ink-600">
              Rules only help if a nurse can check them in ten seconds. Try a
              few situations.
            </p>
            <PolicyStage
              situations={[
                [
                  "Draft a notice for the waiting room",
                  "Yes",
                  "No patient is mentioned, and a colleague reads it first.",
                  "good",
                ],
                [
                  "Paste a referral letter into a free chatbot",
                  "No",
                  "Patient data never goes into a public tool. Not even without the name.",
                  "stop",
                ],
                [
                  "Let speech-to-text write the consultation note",
                  "Yes, then check",
                  "Only in the tool under contract. The clinician reads and signs the note.",
                  "good",
                ],
                [
                  "Summarise the team meeting",
                  "In Copilot",
                  "Fine for planning and policy. Not when individual patients were discussed.",
                  "check",
                ],
                [
                  "Ask an AI what dose to give",
                  "No",
                  "Use the sources your organisation has approved for clinical decisions.",
                  "stop",
                ],
                [
                  "Try a new AI app on your own phone",
                  "Ask first",
                  "Report it. It goes into the register before anyone uses it at work.",
                  "check",
                ],
              ]}
              note="Example rules. Yours are agreed with your own team and privacy officer."
            />
          </Container>
        </Pin>
      </section>

      <Division
        title="You decide. We prepare the decision."
        text="Responsibility for AI in care stays inside your organisation. We make sure the people who carry it have the overview."
        columns={["Work", "We do", "You do"]}
        rows={[
          [
            "Register",
            "Interview the teams and list every tool, its use and its data.",
            "Name an owner for each tool.",
          ],
          [
            "Policy",
            "Draft one page from what your teams already do.",
            "Agree it with staff and sign it.",
          ],
          [
            "Suppliers",
            "Prepare the questions and compare the answers.",
            "Ask them, and decide who stays.",
          ],
          [
            "Privacy assessment",
            "Collect the facts about each tool in one place.",
            "Your privacy officer judges the risk.",
          ],
          [
            "EU AI Act",
            "Set out per tool what is known about its risk class, and what is missing.",
            "Have it confirmed where it matters.",
          ],
        ]}
      />

      <Pricing
        title="What it costs, in three steps."
        rows={[
          {
            price: "Free",
            when: "45 minutes",
            name: "A call and a written report",
            text: "Which AI tools are probably in use, what is already arranged and what to look at first. No patient data, no access to your systems.",
          },
          {
            price: "€500",
            when: "1 week",
            name: "Starter for one team",
            text: "Register, one-page policy and a 45-minute session for one team or a small practice.",
          },
          {
            price: "Fixed",
            when: "quoted in writing",
            name: "The whole organisation",
            text: "All teams and suppliers in one register, the open questions closed and an overview for the board.",
          },
        ]}
        note="The €500 counts toward the larger track if you continue within 60 days."
      />

      <Faq
        title="Questions from care organisations."
        items={[
          [
            "Do you need access to our patient records?",
            "No. We talk with your teams and look at tools, contracts and settings. If a document contains patient data, we ask you not to send it.",
          ],
          [
            "Can you build an agent for our practice?",
            "Not on anything that touches patient data. For the office side, such as supplier invoices, we look in the free scan at whether it can be kept fully separate.",
          ],
          [
            "Do you decide whether a tool is a medical device?",
            "No. That is for the supplier and your own experts. We make sure the question is asked and the answer is on file.",
          ],
          [
            "We already have an AI policy. Is this still useful?",
            "Often the policy exists and the overview does not. We can start with the register and check whether the policy matches what people really do.",
          ],
        ]}
      />

      <Closing
        title="Start with one team and one honest list."
        text="In 45 minutes we go through the AI tools in use and what is already arranged. You get a written report, and you keep it whether or not we work together."
      >
        <ButtonLink size="lg" href="/free-ai-scan">
          Free AI scan
          <ArrowRight aria-hidden size={18} />
        </ButtonLink>
        <MoreLink href="/services/ai-governance">
          More about AI Governance
        </MoreLink>
      </Closing>
    </>
  );
}
