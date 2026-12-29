#!/usr/bin/env node
/* Renders the bilingual A4 counter poster (poster/index.html) to:
 *   assets/downloads/awadh-counter-poster-a4.pdf   (one A4 page, print media)
 *   assets/img/poster-preview.webp                 (site preview image, 794x1123)
 * Run: npm run assets:poster   (after `npm run assets:qr` and `npm run build`)
 * Requires devDependencies (playwright + chromium, sharp): npx playwright install chromium
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";
import { startServer, REPO } from "./serve.mjs";

const PORT = Number(process.env.POSTER_PORT || 4183);
const BASE = `http://127.0.0.1:${PORT}/design4`;

const outPdf = path.join(REPO, "assets/downloads/awadh-counter-poster-a4.pdf");
const outPreview = path.join(REPO, "assets/img/poster-preview.webp");
const outPng = process.env.POSTER_PNG || path.join(os.tmpdir(), "awadh-poster-preview.png");

fs.mkdirSync(path.dirname(outPdf), { recursive: true });
fs.mkdirSync(path.dirname(outPreview), { recursive: true });
fs.mkdirSync(path.dirname(outPng), { recursive: true });

/* Same server the local preview uses: repository mounted under /design4 so
 * URLs match GitHub Pages project-site paths and absolute links resolve. */
const served = await startServer({ port: PORT });

let browser;
try {
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1300 }, deviceScaleFactor: 1 });
  await page.goto(`${BASE}/poster/`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => {
    const img = document.querySelector(".poster-qr-frame img");
    return img && img.complete && img.naturalWidth > 0;
  });

  /* PDF — print media, poster is exactly 210mm x 297mm at zoom 1. */
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: outPdf,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 }
  });

  /* Preview image — screen media, unscaled poster element. */
  await page.emulateMedia({ media: "screen" });
  await page.evaluate(() => document.fonts.ready);
  const poster = page.locator("#counter-poster");
  const buffer = await poster.screenshot({ type: "png" });
  fs.writeFileSync(outPng, buffer);
  await sharp(buffer)
    .resize({ width: 794, withoutEnlargement: false })
    .extract({ left: 0, top: 0, width: 794, height: 1123 })
    .webp({ quality: 88, effort: 5 })
    .toFile(outPreview);

  const dims = await sharp(buffer).metadata();
  console.log(`Poster element screenshot: ${dims.width}x${dims.height}px`);
  console.log("Wrote", path.relative(REPO, outPdf));
  console.log("Wrote", path.relative(REPO, outPreview));
  console.log("Wrote", outPng);
} finally {
  if (browser) await browser.close();
  await served.close();
}
