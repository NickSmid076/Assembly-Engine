// Dropdowns in the header. See check-pages.mjs for how to start the server.
import assert from "node:assert/strict";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const base = process.env.BASE ?? "http://localhost:3411";
const shots = process.argv[2];
const browser = await chromium.launch();
const COUNT = { Services: 5, Industries: 5 };

async function desktop() {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  const nav = page.getByRole("navigation", { name: "Main" });
  const shut = () => nav.locator("ul").waitFor({ state: "detached" });
  for (const [name, count] of Object.entries(COUNT)) {
    const trigger = nav.getByRole("button", { name });
    // Hover opens it, a click keeps it open, and the pointer can reach the last link.
    await trigger.hover();
    await trigger.click();
    assert.equal(await trigger.getAttribute("aria-expanded"), "true");
    assert.equal(await nav.locator("ul a").count(), count);
    await page.waitForTimeout(250);
    const a = await trigger.boundingBox();
    const b = await nav.locator("ul a").last().boundingBox();
    await page.mouse.move(b.x + 20, b.y + b.height / 2, { steps: 25 });
    assert.equal(await nav.locator("ul a").count(), count, "closed on the way");
    assert.ok(a.y < b.y);
    // Nothing on the page may paint over an open menu.
    assert.ok(
      await nav.locator("ul a").evaluateAll((links) =>
        links.every((l) => {
          const r = l.getBoundingClientRect();
          return l.contains(
            document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2),
          );
        }),
      ),
      "menu is covered",
    );
    if (shots) await page.screenshot({ path: `${shots}/nav-${name}.png` });
    const axe = await new AxeBuilder({ page }).include("header").analyze();
    assert.deepEqual(axe.violations.map((v) => v.id), []);
    await page.mouse.move(700, 850);
    await shut();
    // Keyboard: Enter opens, Tab moves in, Escape closes and returns focus.
    await trigger.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    assert.equal(
      await page.evaluate(() => document.activeElement.closest("ul") !== null),
      true,
    );
    await page.keyboard.press("Escape");
    await shut();
    assert.ok(await trigger.evaluate((e) => e === document.activeElement));
  }
  await nav.getByRole("button", { name: "Services" }).hover();
  await nav.getByRole("link", { name: "AI Governance" }).click();
  await page.waitForURL("**/services/ai-governance");
  await page.mouse.move(700, 850);
  await shut();
}

async function tablet() {
  const ctx = await browser.newContext({
    viewport: { width: 1180, height: 820 },
    hasTouch: true,
  });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  const t = page.locator("header").getByRole("button", { name: "Industries" });
  for (const state of ["true", "false", "true"]) {
    await t.tap();
    assert.equal(await t.getAttribute("aria-expanded"), state);
  }
  await page.touchscreen.tap(60, 780);
  assert.equal(await t.getAttribute("aria-expanded"), "false");
}

async function mobile() {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: "networkidle" });
  await page.locator('header summary[aria-label="Menu"]').click();
  const menu = page.locator("header details").first();
  for (const [name, count] of Object.entries(COUNT)) {
    await menu.locator("summary", { hasText: name }).click();
    assert.equal(await menu.locator("ul a:visible").count(), count);
    if (shots) await page.screenshot({ path: `${shots}/nav-m-${name}.png` });
  }
  const axe = await new AxeBuilder({ page }).include("header").analyze();
  assert.deepEqual(axe.violations.map((v) => v.id), []);
  await menu.getByRole("link", { name: "Healthcare" }).click();
  await page.waitForURL("**/industries/healthcare");
  assert.equal(await page.locator("header details[open]").count(), 0);
}

await Promise.all([desktop(), tablet(), mobile()]);
await browser.close();
console.log("nav ok");
