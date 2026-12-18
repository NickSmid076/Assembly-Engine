import createMDX from "@next/mdx";
import type { NextConfig } from "next";

/**
 * Addresses of the site before the redesign. Temporary on purpose: browsers remember
 * permanent ones, and /nl may come back with a Dutch version.
 */
const OLD = "/:locale(nl|en)";
const MOVED = {
  "/blog/what-not-to-automate": "/insights/what-not-to-automate",
  "/blog/:path*": "/insights",
  "/services/brand-digital-presence": "/web-design-and-branding",
  "/services/customer-acquisition": "/web-design-and-branding",
  "/services/:path+": "/services/back-office-agents",
  "/services": "/services",
  "/case-studies/:path*": "/web-design-and-branding",
  "/about": "/about",
  "/contact": "/contact",
  "/:path*": "/",
};

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  redirects: () =>
    Object.entries(MOVED).map(([from, destination]) => ({
      source: OLD + from,
      destination,
      permanent: false,
    })),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default createMDX()(nextConfig);
