import { chromium } from "playwright";
import { startServer } from "../tools/serve.mjs";
const s = await startServer({ port: 4199 });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1300 } });
await page.goto(s.base + "/design4/poster/", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const info = await page.evaluate(() => {
  const out = {};
  for (const sel of [".poster-label", ".poster-address", ".poster-url-note", ".poster-sub", ".poster-hours", ".poster-lic-no", ".poster-qr-cap"]) {
    const el = document.querySelector(sel);
    const cs = getComputedStyle(el);
    out[sel] = { ff: cs.fontFamily, fw: cs.fontWeight, fs: cs.fontSize, loaded: [...document.fonts].filter(f => f.status === "loaded").map(f => f.family + ":" + f.weight) };
    delete out[sel].loaded;
  }
  out.faces = [...document.fonts].map(f => `${f.family}|${f.weight}|${f.status}`);
  return out;
});
console.log(JSON.stringify(info, null, 1));
await browser.close(); await s.close();
