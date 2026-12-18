// Cookie banner and Google Analytics. See check-pages.mjs for how to start the server.
// The live domain is mapped to the local server, and hits to Google are caught, never sent.
import assert from "node:assert/strict";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const base = process.env.BASE ?? "http://localhost:3411";
const shots = process.argv[2];
const port = new URL(base).port;
const live = `http://www.assembly-engine.com:${port}`;
const browser = await chromium.launch({
  args: ["--host-resolver-rules=MAP www.assembly-engine.com 127.0.0.1"],
});

async function open(url, width = 1440) {
  const ctx = await browser.newContext({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
  });
  const seen = { scripts: 0, hits: 0, views: [] };
  await ctx.route(/google-analytics\.com|analytics\.google\.com|doubleclick\.net/, (r) => {
    seen.hits++;
    // A hit names its page in the URL, or per event in the body when GA batches them.
    const parts = [
      new URL(r.request().url()).search,
      ...(r.request().postData() ?? "").split("\r\n"),
    ];
    for (const part of parts) {
      const dl = new URLSearchParams(part).get("dl");
      if (dl) seen.views.push(new URL(dl).pathname);
    }
    return r.fulfill({ status: 204 });
  });
  ctx.on("request", (r) => {
    if (r.url().includes("googletagmanager.com/gtag")) seen.scripts++;
  });
  const page = await ctx.newPage();
  await page.goto(url);
  const ga = async () =>
    (await ctx.cookies()).filter((c) => c.name.startsWith("_ga")).length;
  const banner = page.getByRole("region", { name: "May we measure" });
  return { ctx, page, seen, ga, banner };
}
const button = (p, name) => p.getByRole("button", { name, exact: true });

// Nothing reaches Google before a choice or after declining, and the choice is remembered.
async function decline(width) {
  const { ctx, page, seen, ga, banner } = await open(live, width);
  await banner.waitFor();
  if (shots) await page.screenshot({ path: `${shots}/consent-${width}.png` });
  const axe = await new AxeBuilder({ page })
    .include('[aria-labelledby="cookie-title"]')
    .analyze();
  assert.deepEqual(axe.violations.map((v) => v.id), []);
  await page.waitForTimeout(1500);
  await button(page, "Decline").click();
  await banner.waitFor({ state: "detached" });
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await banner.count(), 0);
  assert.deepEqual([seen.scripts, seen.hits, await ga()], [0, 0, 0]);
  await ctx.close();
}

// Accept on the live domain: every page counts. Withdraw: cookies go and new pages do not count.
// GA still sends events it recorded before the withdrawal, up to five seconds later.
async function acceptThenWithdraw() {
  const { ctx, page, seen, ga, banner } = await open(live);
  const until = async (what, ok) => {
    for (let i = 0; i < 60; i++) {
      if (await ok()) return;
      await page.waitForTimeout(250);
    }
    assert.fail(what);
  };
  await button(page, "Accept").click();
  await until("no hit after accepting", async () => seen.hits > 0);
  await until("no cookies after accepting", async () => (await ga()) === 2);
  const visit = async (name, path) => {
    await page.locator("footer").getByRole("link", { name, exact: true }).click();
    await page.waitForURL(`**${path}`);
  };
  await visit("About", "/about");
  await until("no hit for the next page", async () => seen.views.includes("/about"));
  await button(page, "Cookie settings").click();
  await banner.waitFor();
  assert.equal(await page.evaluate(() => document.activeElement.textContent), "Decline");
  await button(page, "Decline").click();
  assert.equal(await page.evaluate(() => document.activeElement.id), "cookie-settings");
  await until("cookies stay after withdrawing", async () => (await ga()) === 0);
  await visit("Contact", "/contact");
  await page.waitForTimeout(8000);
  assert.ok(!seen.views.includes("/contact"), "counted after withdrawing");
  assert.equal(await ga(), 0);
  await ctx.close();
}

// Accept on localhost: the script loads, but the visit is not counted.
async function localhost() {
  const { ctx, page, seen, ga } = await open(base);
  await button(page, "Accept").click();
  await page.waitForTimeout(6000);
  assert.deepEqual([seen.scripts, seen.hits, await ga()], [1, 0, 0]);
  await ctx.close();
}

await Promise.all([decline(1440), decline(390), acceptThenWithdraw(), localhost()]);
await browser.close();
console.log("consent ok");
