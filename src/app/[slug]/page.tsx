import type { Metadata } from "next";
import { Pending } from "@/components/site/pending";
import { PENDING } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(PENDING).map((slug) => ({ slug }));

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  return { title: PENDING[(await params).slug], robots: { index: false } };
}
export default async function Page({ params }: PageProps<"/[slug]">) {
  return <Pending title={PENDING[(await params).slug]} />;
}
