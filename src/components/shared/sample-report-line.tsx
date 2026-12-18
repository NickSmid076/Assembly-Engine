import Link from "next/link";

export function SampleReportLine() {
  return (
    <>
      Want to see what a result looks like?{" "}
      <Link
        className="font-semibold text-on-dark underline underline-offset-4"
        href="/sample-report"
      >
        Read a sample scan report
      </Link>
      , no form to fill in.
    </>
  );
}
