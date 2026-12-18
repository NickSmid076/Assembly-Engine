import { Hero } from "@/components/accounting/hero";
import { Questions } from "@/components/accounting/questions";
import { Division } from "@/components/accounting/division";
import { Files } from "@/components/accounting/files";
import { Software } from "@/components/accounting/software";
import { Starters } from "@/components/accounting/starters";
import { Project } from "@/components/accounting/project";
import { Faq } from "@/components/accounting/faq";
import { Closing } from "@/components/accounting/closing";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "AI for accounting and tax firms",
  "Hand over document chasing, invoice coding and file checks. Built on the software your firm already uses, with your team approving each step.",
  "/industries/accounting-and-tax",
);

export default function Page() {
  return (
    <>
      <Hero />
      <Questions />
      <Division />
      <Files />
      <Software />
      <Starters />
      <Project />
      <Faq />
      <Closing />
    </>
  );
}
