import { cn } from "@/lib/cn";

/** Short statements in plain columns: a title and one sentence each. */
export function Facts({
  items,
  className,
}: {
  items: (readonly [title: string, text: string])[];
  className?: string;
}) {
  return (
    <ul className={cn("rvs grid gap-x-12 gap-y-10 md:grid-cols-2", className)}>
      {items.map(([title, text]) => (
        <li key={title} className="flex flex-col gap-1.5">
          <h3 className="text-[19px] font-semibold tracking-[-0.015em]">
            {title}
          </h3>
          <p className="max-w-115 text-[16px] leading-[1.55] text-ink-600 in-[.dark]:text-on-dark-muted">
            {text}
          </p>
        </li>
      ))}
    </ul>
  );
}
