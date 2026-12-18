// Forms and demos, against a server started WITHOUT mail keys. See check-pages.mjs for how to start it.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.BASE ?? "http://localhost:3411";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

// Empty submit: errors appear, focus lands on the first wrong field.
await page.goto(`${base}/contact`);
await page.getByRole("button", { name: "Send message" }).click();
await page.getByText("Enter your name.").waitFor();
assert.equal(await page.evaluate(() => document.activeElement.id), "c-name");

// Valid submit without keys: honest failure, nothing typed is lost.
await page.getByRole("button", { name: "Something else" }).click();
await page.fill("#c-name", "Test");
await page.fill("#c-mail", "test@example.com");
await page.fill("#c-msg", "Hello");
await page.getByRole("button", { name: "Send message" }).click();
await page.getByText("This did not send.").waitFor();
assert.equal(await page.inputValue("#c-msg"), "Hello");
assert.equal(
  await page
    .getByRole("button", { name: "Something else" })
    .getAttribute("aria-pressed"),
  "true",
);

// Scan form keeps the chosen size after a failed submit.
await page.goto(`${base}/free-ai-scan`);
await page.fill("#sc-name", "Test");
await page.fill("#sc-mail", "nope");
await page.fill("#sc-firm", "Firm");
await page.selectOption("#sc-size", "20 to 49");
await page.getByRole("button", { name: "Request the free scan" }).click();
await page.getByText("Enter an email address").waitFor();
assert.equal(await page.inputValue("#sc-size"), "20 to 49");

// Newsletter in the footer.
await page.fill("#footer-email", "test@example.com");
await page.getByRole("button", { name: "Subscribe" }).click();
await page.getByText("Subscribing did not work.").waitFor();

// Homepage replay: pick a scene, wait for the draft, approve it.
await page.goto(base);
await page.getByRole("button", { name: "Process invoices" }).click();
await page.mouse.move(5, 5);
await page
  .getByRole("button", { name: "Approve bookings" })
  .click({ timeout: 15000 });
await page.getByText("Approved and booked").waitFor();

// Pause holds the clock.
const log = page.getByText("Audit log, kept in your tenant").locator("../..");
await log.scrollIntoViewIfNeeded();
await page.mouse.move(5, 5);
await log.getByRole("button", { name: "Pause animation" }).click();
await page.mouse.move(5, 5);
const before = await log.innerText();
await page.waitForTimeout(2500);
assert.equal(await log.innerText(), before);
await page
  .getByRole("button", { name: "Open the door for 60 minutes" })
  .click();
await page.getByText("Access open. Closes by itself in 60 minutes.").waitFor();

// Mobile menu opens and closes after navigating.
await page.setViewportSize({ width: 390, height: 800 });
await page.goto(base);
await page.locator('header summary[aria-label="Menu"]').click();
await page
  .locator("header details")
  .first()
  .getByRole("link", { name: "About" })
  .click();
await page.waitForURL("**/about");
assert.equal(await page.locator("header details[open]").count(), 0);

await browser.close();
console.log("forms and demos ok");
