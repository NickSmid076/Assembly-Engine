import { Hero } from "@/components/contact/hero";
import { After } from "@/components/contact/after";
import { LeaveOut } from "@/components/contact/leave-out";
import { Shortcuts } from "@/components/contact/shortcuts";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Contact",
  "Ask a question about a service, a price or whether your idea is possible. You get an answer from Nick.",
  "/contact",
);

export default function Page() {
  return (
    <>
      <Hero />
      <After />
      <LeaveOut />
      <Shortcuts />
    </>
  );
}
