// Renders src/app/opengraph-image.png from the running site's own font and colours.
import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  javaScriptEnabled: false,
});
await page.goto(process.env.BASE ?? "http://localhost:3411");
await page.evaluate(() => {
  document.body.innerHTML = `<div class="bg-sky text-ink" style="width:1200px;height:630px;padding:80px;display:flex;flex-direction:column;justify-content:space-between">
    <img src="/assembly-engine-wordmark-colour.svg" width="320" height="40">
    <div style="font-size:108px;line-height:1.02;font-weight:500;letter-spacing:-0.045em">The work nobody was hired for, handled<span class="bg-signal" style="display:inline-block;width:20px;height:20px;margin-left:8px"></span></div></div>`;
});
await page.waitForLoadState("networkidle");
await page.screenshot({ path: "src/app/opengraph-image.png" });
await browser.close();
