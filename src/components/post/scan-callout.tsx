import { MoreLink } from "@/components/shared/more-link";

export function ScanCallout({
  title = "Want this test run on your own tasks?",
  text = "The free AI scan takes two tasks from your week and puts them through these questions. You get the result in writing.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <aside className="mt-10 flex flex-col items-start gap-3 rounded-lg bg-sky p-6 sm:p-8">
      <span className="text-[26px] leading-[1.15] font-medium tracking-[-0.035em]">
        {title}
      </span>
      <span className="text-[17px] leading-[1.55] text-ink-700">{text}</span>
      <MoreLink href="/free-ai-scan">How the free scan works</MoreLink>
    </aside>
  );
}
