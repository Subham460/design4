/* Scratch: scroll through the sticky statement scene and screenshot viewport. */
import { chromium } from "playwright";
import { startServer } from "../tools/serve.mjs";

const s = await startServer({ port: 4196 });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: "no-preference" });
const page = await ctx.newPage();
const errs = [];
page.on("pageerror", (e) => errs.push(String(e)));
await page.goto(s.base + "/design4/pharmacy/", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const info = await page.evaluate(() => {
  const scene = document.querySelector("#why");
  const wrap = document.querySelector(".scene-sticky");
  const photo = document.querySelector(".scene-photo");
  const statement = document.querySelector(".statement");
  const r = scene.getBoundingClientRect();
  return {
    supports: CSS.supports("animation-timeline: view()"),
    sceneTop: r.top + scrollY, sceneH: r.height,
    wrap: wrap && getComputedStyle(wrap).position,
    photo: photo && JSON.stringify(photo.getBoundingClientRect()),
    statement: statement && JSON.stringify(statement.getBoundingClientRect()),
    stAnim: statement && getComputedStyle(statement).animationName,
    timelines: statement && getComputedStyle(statement).animationTimeline
  };
});
console.log(JSON.stringify(info, null, 1));
const top = info.sceneTop;
const H = 900;
for (const [name, frac] of [["s0", -0.6], ["s1", 0.0], ["s2", 0.35], ["s3", 0.6], ["s4", 0.85], ["s5", 1.1]]) {
  await page.evaluate((y) => window.scrollTo(0, y), top + frac * (info.sceneH - H));
  await page.waitForTimeout(250);
  await page.screenshot({ path: `/tmp/opencode/shots/scene-${name}.png` });
}
const box = await page.evaluate(() => {
  const st = document.querySelector(".statement");
  const r = st.getBoundingClientRect();
  return { x: r.x, w: r.width, sw: st.scrollWidth, cw: st.clientWidth, sh: st.scrollHeight, ch: st.clientHeight };
});
console.log("statement", JSON.stringify(box), errs);
await browser.close();
await s.close();
