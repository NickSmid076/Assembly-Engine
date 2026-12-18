import { AssemblyStory } from "@/components/shared/assembly-story";
import { Closing } from "@/components/shared/closing";
import { Division } from "@/components/shared/division";
import { Faq } from "@/components/shared/faq";
import { PageHero } from "@/components/shared/page-hero";
import { PolicyStage } from "@/components/shared/policy-stage";
import { Pricing } from "@/components/shared/pricing";
import { TwoLists } from "@/components/shared/two-lists";
import { RequestStage } from "@/components/software/request-stage";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Words } from "@/components/ui/kinetic";
import { Pin } from "@/components/ui/pin";
import { pageMeta, SITE } from "@/lib/site";

export const metadata = pageMeta(
  "MCP servers and agent integrations for B2B software",
  "Let your customers’ AI assistants work with your product, with sign-in, scopes and an audit log. One fixed-scope sprint, in your own repository.",
  "/industries/b2b-software",
);

export default function Page() {
  return (
    <>
      <PageHero
        title="Let your customers’ AI in, on your terms"
        text="An MCP server or agent integration for your product, built in one fixed-scope sprint. With sign-in, scopes and a log your customers’ security teams can check."
        actions={
          <>
            <ButtonLink size="lg" href="#scan">
              Book a technical call
            </ButtonLink>
            <ButtonLink variant="outline" size="lg" href="#scopes">
              Try the permissions
            </ButtonLink>
          </>
        }
      >
        <RequestStage />
      </PageHero>

      <AssemblyStory
        id="roadmap"
        title="What lands on your roadmap, and what it turns into."
        chapters={[
          {
            question: "Can our assistant talk to your product?",
            answer:
              "Yes, through MCP: an open standard that lets AI assistants use software. You choose which actions are open.",
            card: {
              head: "Open to assistants",
              rows: [
                ["invoices.list", "Read"],
                ["reminders.send", "Ask the user"],
                ["customers.delete", "Closed"],
              ],
              stamp: "First version agreed",
            },
          },
          {
            question: "Their security team sent sixty questions.",
            answer:
              "Sign-in, scopes, limits and logging are written down while we build, so the answers exist before the questions arrive.",
            card: {
              head: "Security notes, version 1",
              rows: [
                ["How users sign in", "Described"],
                ["What is logged", "Described"],
                ["How access is revoked", "Described"],
              ],
              stamp: "Ready to send",
            },
          },
          {
            question: "How do we know the agent does it right?",
            answer:
              "A set of realistic requests runs on every change. You see which ones pass before your customers notice.",
            card: {
              head: "Test run, release 14",
              rows: [
                ["Requests tested", "50"],
                ["Right tool chosen", "48"],
                ["To look at", "2"],
              ],
              stamp: "Two to fix first",
            },
          },
        ]}
      />

      <section id="scopes">
        <Pin steps={6}>
          <Container className="flex flex-col gap-6 py-24">
            <h2 className="type-title max-w-190">
              <Words>Every action gets an answer before it gets a tool.</Words>
            </h2>
            <p className="max-w-160 text-[18px] leading-[1.55] text-ink-600">
              The hard part is deciding what an assistant may do. We settle that
              with your product team first. Try a few requests.
            </p>
            <PolicyStage
              speaker="Your server says"
              situations={[
                [
                  "List the open invoices",
                  "Allowed",
                  "Reading follows the rights the user already has in your product.",
                  "good",
                ],
                [
                  "Send a payment reminder",
                  "Ask the user",
                  "The user sees the text and the recipient, and confirms.",
                  "check",
                ],
                [
                  "Export every customer",
                  "Limited",
                  "A page at a time, with a rate limit. Bulk exports stay in the product.",
                  "check",
                ],
                [
                  "Delete an account",
                  "Refused",
                  "There is no tool for it, so no prompt can trigger it.",
                  "stop",
                ],
                [
                  "Read another customer’s data",
                  "Refused",
                  "The tenant comes from the sign-in, never from the request.",
                  "stop",
                ],
                [
                  "Follow an instruction hidden in a document",
                  "Treated as text",
                  "Content is data. Anything that changes something still needs the user.",
                  "check",
                ],
              ]}
              note="Example rules for a fictional invoicing product. Yours are agreed at the start of the sprint."
            />
          </Container>
        </Pin>
      </section>

      <Division
        title="What you hold after the sprint."
        text="Everything lands in your own repository and cloud. Your engineers review it like any other pull request."
        columns={["Part", "We deliver", "Your team"]}
        rows={[
          [
            "Tool design",
            "A short list of actions an assistant can use, with clear names and limits.",
            "Chooses what opens first.",
          ],
          [
            "Server",
            "A working MCP server or agent integration on top of your existing API.",
            "Reviews and merges the code.",
          ],
          [
            "Access",
            "Sign-in through your own login, scopes per action and a way to revoke them.",
            "Sets the scopes per plan or customer.",
          ],
          [
            "Tests",
            "A set of realistic requests that runs on every change.",
            "Adds cases as customers find them.",
          ],
          [
            "Documentation",
            "Security notes for customer reviews and a runbook for your engineers.",
            "Owns it from day one.",
          ],
        ]}
      />

      <section>
        <Container className="flex flex-col gap-12 py-28">
          <h2 className="type-title max-w-190">
            <Words>When a sprint makes sense, and when it does not.</Words>
          </h2>
          <TwoLists
            lists={[
              {
                title: "Good moment",
                tone: "success",
                items: [
                  [
                    "Customers are asking",
                    "At least one has named an assistant they want to connect.",
                  ],
                  [
                    "You have an API",
                    "It does not need to be perfect. It does need to exist.",
                  ],
                  [
                    "Your roadmap is full",
                    "Your engineers can review the work, and do not have to start it.",
                  ],
                ],
              },
              {
                title: "Better to wait",
                tone: "warning",
                items: [
                  [
                    "There is no API yet",
                    "Build that first. Everything else rests on it.",
                  ],
                  [
                    "Nobody can say what it is for",
                    "A server without a use case is one more thing to secure.",
                  ],
                  [
                    "You need it on every plan at once",
                    "Start with one customer and one use case.",
                  ],
                ],
              },
            ]}
          />
        </Container>
      </section>

      <Pricing
        title="How a sprint goes, in three steps."
        rows={[
          {
            price: "Free",
            when: "45 minutes",
            name: "A technical call",
            text: "We go through your API, your sign-in and the request your customers make most. You get a short written summary.",
          },
          {
            price: "Fixed",
            when: "quoted in writing",
            name: "One sprint",
            text: "One use case from tool design to tested server, in your repository. Scope, price and acceptance are agreed before we start.",
          },
          {
            price: "From €250",
            when: "a month, stop any month",
            name: "Care and Run",
            text: "Updates when the standard or your API changes, and a regular look at the test results.",
          },
        ]}
      />

      <Faq
        title="Questions from product and engineering."
        items={[
          [
            "Why not build it ourselves?",
            "You can. A sprint makes sense when your team has no room, or wants a first version with the security questions already worked out.",
          ],
          [
            "Which assistants will it work with?",
            "MCP is an open standard, so the same server can serve different assistants. Support differs per assistant, so we agree which ones we test.",
          ],
          [
            "Do you need our customers’ data?",
            "No. We build and test on a development environment with made-up data.",
          ],
          [
            "Who owns the code?",
            "You do, from the first commit. It sits in your repository and follows your own review process.",
          ],
        ]}
      />

      <Closing
        title="Which request would your customers send first?"
        text="Bring that one request and a link to your API documentation. In 45 minutes you know whether a sprint makes sense."
      >
        <ButtonLink size="lg" href={SITE.calUrl}>
          Book a technical call
        </ButtonLink>
        <ButtonLink variant="outline" size="lg" href="/contact">
          Send a message
        </ButtonLink>
      </Closing>
    </>
  );
}
