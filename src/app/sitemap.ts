import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { INDUSTRIES, SITE } from "@/lib/site";

const PATHS = [
  "",
  "/services",
  "/services/back-office-agents",
  "/services/private-ai-workspace",
  "/services/ai-governance",
  ...INDUSTRIES.map((i) => i.href),
  "/free-ai-scan",
  "/insights",
  "/about",
  "/contact",
  "/privacy",
  "/cookies",
];
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = ARTICLES.flatMap((a) =>
    a.slug ? [`/insights/${a.slug}`] : [],
  );
  return [...PATHS, ...posts].map((p) => ({ url: SITE.url + p }));
}
