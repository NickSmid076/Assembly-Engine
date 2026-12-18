import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

/** Hero buttons of an industry page: the free scan, and a jump to something on the page. */
export function ScanActions({ href, label }: { href: string; label: string }) {
  return (
    <>
      <ButtonLink size="lg" href="#scan">
        Free AI scan
        <ArrowRight aria-hidden size={18} />
      </ButtonLink>
      <ButtonLink variant="outline" size="lg" href={href}>
        {label}
      </ButtonLink>
    </>
  );
}
