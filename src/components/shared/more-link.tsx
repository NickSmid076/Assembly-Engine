import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";

/** A text link with an arrow. */
export function MoreLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-signal hover:text-signal-hover",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden size={16} />
    </Link>
  );
}
