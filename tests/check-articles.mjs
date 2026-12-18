// Usage: npm run build && npx next start -p 3411, then: node tests/check-articles.mjs
// Uses the interactive figures in the articles and checks what they answer.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.BASE ?? "http://localhost:3411";
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
});
page.on("pageerror", (e) => assert.fail(e.message));
const open = async (slug) => {
  await page.goto(`${base}/insights/${slug}`, { waitUntil: "networkidle" });
  const decline = page.getByRole("button", { name: "Decline" });
  if (await decline.isVisible()) await decline.click();
};
const figure = (text) => page.locator("figure").filter({ hasText: text });

// Label check: every path ends in the right verdict, and Back goes one question back.
await open("ai-transparency-rules-chatbots-and-labels");
const check = figure("Does this need a label?");
for (const [path, verdict] of [
  ["N", "No label needed"],
  ["YY", "Tell them it is AI"],
  ["YNY", "Label it"],
  ["YNNN", "No label needed"],
  ["YNNYY", "Probably no label"],
  ["YNNYN", "Label it"],
]) {
  for (const a of path)
    await check
      .getByRole("button", { name: a === "Y" ? "Yes" : "No", exact: true })
      .click();
  await check.getByText(verdict, { exact: true }).waitFor();
  await check.getByRole("button", { name: "Check something else" }).click();
}
await check.getByRole("button", { name: "Yes", exact: true }).click();
await check.getByRole("button", { name: "Back" }).click();
await check.getByText("Does AI make something").waitFor();

// Calculators
const slide = (fig, label, value) => fig.getByLabel(label).fill(String(value));
await open("chasing-clients-for-documents");
const hours = figure("What does chasing cost you");
await hours.getByText("22 hours").waitFor();
await slide(hours, "Clients with annual accounts", 400);
await hours.getByText("44 hours").waitFor();
const intake = figure("Document intake");
await intake.getByRole("button", { name: "No", exact: true }).click();
await intake.getByText("The file is complete. Someone").waitFor();

await open("fee-pressure-and-rising-costs");
const gain = figure("Who keeps the gain?");
await gain.getByText("129").waitFor();
await slide(gain, "Hours it takes now", 5);
await gain.getByText("180").waitFor();

await open("legal-ai-tools-still-hallucinate");
const range = figure("How many wrong answers");
await slide(range, "Questions asked", 60);
await range.getByText("10 to 20").waitFor();

await open("staff-shortage-and-work-pressure");
const loop = figure("How work pressure feeds itself");
await loop.getByRole("button", { name: "Break the loop" }).click();
await loop.getByText("Client data comes on time").waitFor();

// The opener: both pictures can be chosen.
const opener = page.getByRole("group", { name: "Choose a picture" });
await opener.getByRole("button").first().click();
assert.equal(
  await opener.getByRole("button").first().getAttribute("aria-pressed"),
  "true",
);
await browser.close();
console.log("articles ok");
