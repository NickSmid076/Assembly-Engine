// Scroll-driven motion, with motion ON. See check-pages.mjs for how to start the server.
// WIDTH=1440 and SHARD=1/2 run a part of it, so the parts can run side by side.
// Everything must be readable once it reaches the middle of the screen, and demos must keep playing.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.BASE ?? "http://localhost:3411";
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname,
);
const widths = (process.env.WIDTH ?? "1440,390").split(",").map(Number);
const [shard, shards] = (process.env.SHARD ?? "1/1").split("/").map(Number);
const mine = paths.filter((_, i) => i % shards === shard - 1);
assert.ok(mine.length, "nothing to check");
const browser = await chromium.launch();
let checked = 0;

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 820 } });
  for (const path of mine) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.waitForTimeout(1800);
    const bad = await page.evaluate(async () => {
      const bad = [];
      const frame = () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
      const items = [
        ...document.querySelectorAll("main .word, main .rvs > *"),
      ].filter((e) => !e.closest(".story"));
      for (const e of items) {
        e.scrollIntoView({ block: "center", behavior: "instant" });
        await frame();
        const o = Number(getComputedStyle(e).opacity);
        if (o < 0.99) bad.push(`${e.textContent.slice(0, 30)}: opacity ${o}`);
      }
      const w = document.documentElement;
      if (w.scrollWidth > w.clientWidth) bad.push("page scrolls sideways");
      return { bad, n: items.length };
    });
    checked += bad.n;
    assert.deepEqual(bad.bad, [], `${width} ${path}`);

    // Pinned sections fit on the screen and walk through all their steps.
    const pins = await page.evaluate(async () => {
      const out = [];
      for (const pin of document.querySelectorAll(".pin")) {
        const marks = [...pin.querySelectorAll(":scope > .pin-mark")];
        if (!marks[0].getClientRects().length) continue;
        const view = pin.querySelector(":scope > .pin-view");
        const states = new Set();
        for (const m of marks) {
          const r = m.getBoundingClientRect();
          scrollTo({
            top: scrollY + r.top + r.height / 2 - innerHeight / 2,
            behavior: "instant",
          });
          await new Promise((r) => setTimeout(r, 150));
          states.add(view.innerHTML);
        }
        out.push({
          tall: view.firstElementChild.scrollHeight,
          room: 46 * 16, // the shortest screen that pins, see globals.css,
          steps: marks.length,
          states: states.size,
        });
      }
      return out;
    });
    for (const p of pins) {
      console.log(`${width} ${path} pinned: ${JSON.stringify(p)}`);
      assert.ok(p.tall <= p.room, `${path}: pinned section is too tall`);
      assert.ok(p.states >= p.steps, `${path}: pinned steps do not all show`);
    }

    // The pinned story shows exactly one question at a time, also once it is over.
    const stories = await page.evaluate(async () => {
      const el = document.querySelector(".story");
      if (!el) return null;
      const top = el.getBoundingClientRect().top + scrollY;
      const run = el.offsetHeight - innerHeight;
      const n = el.querySelectorAll("li").length;
      const seen = [];
      for (const f of [...Array(n).keys()]
        .map((c) => (c + 0.6) / n)
        .concat(1.05)) {
        scrollTo({ top: top + run * f, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 120));
        seen.push(
          [...el.querySelectorAll("li")].map((li) =>
            [...li.children]
              .map((p) => Number(getComputedStyle(p).opacity))
              .join(),
          ),
        );
      }
      return { seen, n };
    });
    if (stories)
      stories.seen.forEach((row, at) =>
        row.forEach((o, li) =>
          assert.equal(
            o,
            li === Math.min(at, stories.n - 1) ? "1,1" : "0,0",
            `${width} ${path} story step ${at}, question ${li}`,
          ),
        ),
      );
  }
  await page.close();
}

// A demo keeps playing under the pointer.
const page = await browser.newPage({ viewport: { width: 1440, height: 820 } });
await page.goto(base);
await page.locator("#demo").scrollIntoViewIfNeeded();
await page.mouse.move(700, 600);
await page
  .getByRole("button", { name: "Approve and send" })
  .waitFor({ timeout: 12000 });

await browser.close();
console.log(`${checked} reveals readable, stories and demos ok`);
