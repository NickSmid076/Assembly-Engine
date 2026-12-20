import createMDX from "@next/mdx";
import type { NextConfig } from "next";

/**
 * Addresses of the site before the redesign. Temporary on purpose: browsers remember
 * permanent ones, and /nl may come back with a Dutch version.
 */
const WEB = "/services/web-design-and-development";
const OLD = "/:locale(nl|en)";
const MOVED = {
  "/blog/what-not-to-automate": "/insights/what-not-to-automate",
  "/blog/:path*": "/insights",
  "/services/brand-digital-presence": WEB,
  "/services/customer-acquisition": WEB,
  "/services/:path+": "/services/custom-agents-and-automation",
  "/services": "/services",
  "/case-studies/:path*": WEB,
  "/about": "/about",
  "/contact": "/contact",
  "/:path*": "/",
};

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  redirects: () =>
    [
      ...Object.entries(MOVED).map(([from, destination]) => ({
        source: OLD + from,
        destination,
        permanent: false,
      })),
      // The placeholder this service had before it got its own page.
      { source: "/web-design-and-branding", destination: WEB, permanent: false },
      // Two services were renamed.
      {
        source: "/services/back-office-agents",
        destination: "/services/custom-agents-and-automation",
        permanent: false,
      },
      {
        source: "/services/private-ai-workspace",
        destination: "/services/microsoft-cloud-and-security",
        permanent: false,
      },
    ],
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
