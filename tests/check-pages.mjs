// Usage: npm run build && npx next start -p 3411, then: node tests/check-pages.mjs [shots-dir]
// Checks every page in the sitemap at 1440 and 390 px: overflow, anchors, links, console errors, axe.
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const base = process.env.BASE ?? "http://localhost:3411";
const shots = process.argv[2];
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
const browser = await chromium.launch();
const links = new Set();
let problems = 0;
const report = (where, what) => {
  problems++;
  console.log(where, what);
};

for (const width of [1440, 390]) {
  const ctx = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: process.env.MOTION ? "no-preference" : "reduce",
  });
  for (const path of paths) {
    const page = await ctx.newPage();
    const at = `${width} ${path}`;
    page.on(
      "console",
      (m) =>
        m.type() === "error" &&
        report(at, `console: ${m.text().slice(0, 300)}`),
    );
    page.on("pageerror", (e) =>
      report(at, `error: ${e.message.slice(0, 300)}`),
    );
    await page.goto(base + path, { waitUntil: "networkidle" });
    const r = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      return {
        overflow: document.documentElement.scrollWidth - w,
        scrollers: [...document.querySelectorAll("main *")].filter(
          (e) =>
            e.scrollWidth > e.clientWidth + 1 &&
            ["auto", "scroll"].includes(getComputedStyle(e).overflowX),
        ).length,
        h1: document.querySelectorAll("h1").length,
        deadAnchors: [...document.querySelectorAll('a[href^="#"]')]
          .map((a) => a.getAttribute("href"))
          .filter((h) => !document.getElementById(h.slice(1))),
        links: [...document.querySelectorAll('a[href^="/"]')].map((a) =>
          a.getAttribute("href"),
        ),
      };
    });
    r.links.forEach((l) => links.add(l.split("#")[0]));
    if (r.overflow > 0) report(at, `page overflows by ${r.overflow}px`);
    if (r.scrollers) report(at, `${r.scrollers} block(s) scroll sideways`);
    if (r.h1 !== 1) report(at, `${r.h1} h1`);
    if (r.deadAnchors.length)
      report(at, `dead anchors ${[...new Set(r.deadAnchors)]}`);
    // Grid-line backgrounds make axe skip contrast, so drop them first.
    if (shots)
      await page.screenshot({
        path: `${shots}/${width}${path.replaceAll("/", "_")}.png`,
        fullPage: true,
      });
    await page.addStyleTag({ content: "*{background-image:none!important}" });
    const axe = await new AxeBuilder({ page }).analyze();
    for (const v of axe.violations)
      report(
        at,
        `axe ${v.id} x${v.nodes.length}: ${v.nodes
          .slice(0, 3)
          .map((n) => `${n.target} ${n.any[0]?.data?.contrastRatio ?? ""}`)
          .join(" | ")}`,
      );
    await page.close();
  }
  await ctx.close();
}
for (const l of links) {
  const s = (await fetch(base + l)).status;
  if (s !== 200) report(l, `link returns ${s}`);
}
await browser.close();
console.log(`${paths.length} pages, ${links.size} links, ${problems} problems`);
process.exit(problems ? 1 : 0);
