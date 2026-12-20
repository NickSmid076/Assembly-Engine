import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { INDUSTRIES, SITE } from "@/lib/site";

const PATHS = [
  "",
  "/services",
  "/services/custom-agents-and-automation",
  "/services/microsoft-cloud-and-security",
  "/services/ai-governance",
  "/services/web-design-and-development",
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
