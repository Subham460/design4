/* Scratch screenshot helper (not part of the site build).
 * usage: node .scratch/shots.mjs <path> <name> <width> <height> [full|fold] [reduced]
 */
import { chromium } from "playwright";
import { startServer } from "../tools/serve.mjs";

const [, , pagePath = "/pharmacy/", name = "shot", w = "1440", h = "900", mode = "full", motion = "no-preference"] = process.argv;
const s = await startServer({ port: 4198 });
const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: Number(w), height: Number(h) },
  deviceScaleFactor: 1,
  reducedMotion: motion
});
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await page.goto(s.base + "/design4" + pagePath, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
// force lazy images
await page.evaluate(async () => {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = "eager"));
  await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))));
  await document.fonts.ready;
});
await page.waitForTimeout(350);
if (mode === "full") {
  await page.screenshot({ path: `/tmp/opencode/shots/${name}.png`, fullPage: true });
} else {
  await page.screenshot({ path: `/tmp/opencode/shots/${name}.png` });
}
const metrics = await page.evaluate(() => ({
  scrollW: document.documentElement.scrollWidth,
  clientW: document.documentElement.clientWidth,
  scrollH: document.documentElement.scrollHeight,
  h1: [...document.querySelectorAll("h1")].map((e) => { const r = e.getBoundingClientRect(); return { t: e.textContent.trim().slice(0, 40), top: Math.round(r.top), bottom: Math.round(r.bottom) }; }),
  idCard: (() => { const e = document.querySelector(".id-card"); if (!e) return null; const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) }; })(),
  lang: document.documentElement.lang
}));
console.log(name, JSON.stringify(metrics), errors.length ? "ERRORS " + errors.join(" | ") : "");
await browser.close();
await s.close();
