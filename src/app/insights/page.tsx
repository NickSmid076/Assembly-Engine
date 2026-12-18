import { Hero } from "@/components/insights/hero";
import { Articles } from "@/components/insights/articles";
import { Newsletter } from "@/components/insights/newsletter";
import { Closing } from "@/components/insights/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Insights",
  "Practical notes on AI at the office: what to hand over, what to leave alone and what the rules say.",
  "/insights",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Articles />
      <Newsletter />
      <Closing />
    </>
  );
}
