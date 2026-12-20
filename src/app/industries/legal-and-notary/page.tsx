import { SourceStage } from "@/components/legal/source-stage";
import { AgentWindow } from "@/components/shared/agent-window";
import { AssemblyStory } from "@/components/shared/assembly-story";
import { Closing } from "@/components/shared/closing";
import { Division } from "@/components/shared/division";
import { Facts } from "@/components/shared/facts";
import { Faq } from "@/components/shared/faq";
import { MoreLink } from "@/components/shared/more-link";
import { PageHero } from "@/components/shared/page-hero";
import { Pricing } from "@/components/shared/pricing";
import { SampleReportLine } from "@/components/shared/sample-report-line";
import { ScanActions } from "@/components/shared/scan-actions";
import { Starters } from "@/components/shared/starters";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { Pin } from "@/components/ui/pin";
import { LEGAL_SCENES } from "@/lib/agent-scenes";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "AI for law firms and notaries",
  "Intake sorted, contracts read and missing documents listed, each finding with its source. Inside your own environment, with a lawyer or notary signing off.",
  "/industries/legal-and-notary",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="The file is complete before you open it"
        text="AI that sorts intake, reads contracts and lists what is missing, for law firms and notaries. Every finding shows its source. You judge and sign."
        actions={<ScanActions href="#source" label="See it read a contract" />}
      >
        <AgentWindow scenes={LEGAL_SCENES} role="legal assistant" />
      </PageHero>

      <AssemblyStory
        id="signing"
        title="What your office says before a signing, and what it turns into."
        chapters={[
          {
            question: "Is everything in for Thursday’s transfer?",
            answer:
              "One checklist per file that fills itself in as documents arrive, with a drafted request for what is missing.",
            card: {
              head: "File 2026-311, transfer",
              rows: [
                ["Purchase agreement", "Received"],
                ["Land registry extract", "Received"],
                ["Mortgage instruction", "Missing"],
              ],
              stamp: "Request ready to approve",
            },
          },
          {
            question: "Which version of this clause is the right one?",
            answer:
              "The assistant searches your own models and points to the page. An older version is named, so nobody copies it by accident.",
            card: {
              head: "Model clauses, page 6",
              text: "The version of March 2026 applies. An older one from 2022 is still in two folders.",
              stamp: "Source attached",
            },
          },
          {
            question: "Who has time to read forty leases?",
            answer:
              "The agent lists term, notice and rent per contract, with the clause next to it. Your lawyer reads the ones that stand out.",
            card: {
              head: "Review list, 40 leases",
              rows: [
                ["Standard terms", "34"],
                ["Different notice period", "5"],
                ["Conflicting clauses", "1"],
              ],
              stamp: "Six to read first",
            },
          },
        ]}
      />

      <section id="source">
        <Pin steps={5}>
          <Container className="flex flex-col gap-5 py-24 graph:py-4">
            <h2 className="type-title max-w-220">
              <Words>No finding without its clause.</Words>
            </h2>
            <p className="max-w-165 text-[18px] leading-[1.55] text-ink-600">
              You should not have to trust a summary. Each line links to the
              text it came from, and contradictions go to a person.
            </p>
            <SourceStage />
          </Container>
        </Pin>
      </section>

      <Division
        title="It reads and sorts. You judge and sign."
        text="Legal judgement is not something to hand over. The reading, sorting and chasing around it often is."
        rows={[
          [
            "File intake",
            "Recognises each document, names it and files it in the right matter.",
            "Handles what it flags as unclear.",
          ],
          [
            "Missing documents",
            "Keeps the checklist per file and drafts the request.",
            "Approves each request.",
          ],
          [
            "Contract review",
            "Lists the key terms with their clause and marks contradictions.",
            "Judges what they mean for the client.",
          ],
          [
            "Own knowledge",
            "Finds the current model or earlier advice and shows the page.",
            "Decides whether it fits this case.",
          ],
          [
            "Deeds and advice",
            "Prepares the file. It does not draft legal advice on its own.",
            "Writes, checks and signs.",
          ],
        ]}
      >
        <SampleReportLine />
      </Division>

      <section>
        <Container className="grid gap-x-20 gap-y-12 py-28 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <h2 className="type-title">
              <Words>Confidential has to mean confidential.</Words>
            </h2>
            <p className="max-w-140 text-[18px] leading-[1.55] text-ink-600">
              Your duty of secrecy does not stop at a software supplier. So
              everything runs inside your own Microsoft 365 or Azure tenant, in
              the EU. We hold no client data.
            </p>
            <MoreLink href="/#trust">How we handle data</MoreLink>
          </div>
          <Facts
            items={[
              [
                "Access follows your matters",
                "Who may not open a file today will not get an answer from it either.",
              ],
              [
                "Identity documents stay put",
                "Copies of passports stay in the system you already use for them.",
              ],
              [
                "We have no standing access",
                "You open the door for maintenance, and it closes by itself.",
              ],
            ]}
            className="gap-y-8 md:grid-cols-1"
          />
        </Container>
      </section>

      <Starters
        title="Three starters for your office. €500 each."
        items={[
          {
            service: "Document Intelligence",
            title: "Read one kind of document.",
            text: "Leases, purchase agreements or powers of attorney: one type read, named and filed in the right matter.",
            scope:
              "Scope: one document type, your own folder structure, a weekly check on accuracy.",
          },
          {
            service: "Microsoft Cloud and Security",
            title: "Ask your own models.",
            text: "A private assistant on your model clauses or manuals that shows the page behind every answer.",
            scope: "Scope: one source, one team, no client files needed.",
          },
          {
            service: "AI Governance",
            title: "Agree the rules in a week.",
            text: "What staff may and may not put into AI, on one page, with a register of the tools in use.",
            scope: "Scope: policy, register and a 45-minute team session.",
          },
        ]}
        example={{
          title: "New documents",
          rows: [
            ["Purchase agreement", "matter 2026-311", "success"],
            ["Power of attorney", "two matters possible", "warning"],
            ["Land registry extract", "matter 2026-318", "success"],
            ["Newsletter", "ignored", "muted"],
          ],
        }}
        note="The €500 counts toward a full build if you continue within 60 days. Custom-built in code, always with a person in control."
      />

      <Pricing
        title="How a first project goes at your office."
        rows={[
          {
            price: "Free",
            when: "45 minutes",
            name: "A call and a written report",
            text: "We look at your intake and at one or two kinds of documents that cost the most reading time. No client files needed.",
          },
          {
            price: "€500",
            when: "1 to 3 weeks",
            name: "One starter, live",
            text: "One document type or one source, in your own environment. Your own people check the results against the originals.",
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
        title="Questions lawyers and notaries ask first."
        items={[
          [
            "What if the AI gets something wrong?",
            "That can happen, so nothing is used without a check. Each finding shows its clause, unclear ones are marked, and a lawyer or notary signs off.",
          ],
          [
            "We already use a legal AI platform. Does this replace it?",
            "No. Those platforms help with research and drafting. We work on what happens around them: intake, filing and the link with your own systems.",
          ],
          [
            "Does it work with our practice system?",
            "That depends on the connection your supplier offers. We check it in the free scan, before you pay anything.",
          ],
          [
            "Do you help with identity checks or Wwft advice?",
            "No. That stays with your office and the tools you use for it. An agent can at most show that a step in your own checklist is still open.",
          ],
        ]}
      />

      <Closing
        title="Bring one kind of document. We start there."
        text="The free AI and Data Readiness Scan takes 45 minutes. You get a written report on where AI would save your office time, and you keep it whether or not we work together."
      />
    </>
  );
}
