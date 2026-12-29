/* Scratch: element screenshots for visual review.
 * usage: node .scratch/els.mjs <path> <prefix> <width> <height> [reduce|no-preference] [selectors...]
 */
import { chromium } from "playwright";
import { startServer } from "../tools/serve.mjs";

const [, , pagePath, prefix, w = "1440", h = "900", motion = "reduce", ...rest] = process.argv;
const sels = rest.length ? rest : ["#why", "#method", "#pharmacists", "#stock", "#prices", "#four", "#poster", "#corrections", ".order-promo", ".site-footer"];
const s = await startServer({ port: 4197 });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: Number(w), height: Number(h) }, deviceScaleFactor: 1, reducedMotion: motion });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await page.goto(s.base + "/design4" + pagePath, { waitUntil: "networkidle" });
await page.evaluate(async () => {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = "eager"));
  await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))));
  await document.fonts.ready;
});
await page.waitForTimeout(250);
for (let i = 0; i < sels.length; i++) {
  const sel = sels[i];
  const el = page.locator(sel).first();
  try {
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(120);
    await el.screenshot({ path: `/tmp/opencode/shots/${prefix}-${String(i + 1).padStart(2, "0")}.png` });
    const box = await el.boundingBox();
    console.log(sel, JSON.stringify(box));
  } catch (e) {
    console.log(sel, "ERR", String(e).split("\n")[0]);
  }
}
if (errors.length) console.log("ERRORS:", errors.join(" | "));
await browser.close();
await s.close();
