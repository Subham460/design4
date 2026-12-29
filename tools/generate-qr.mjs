#!/usr/bin/env node
/* Generates the static QR assets from the canonical record URL in data.js.
 * Run: npm run assets:qr
 * If the live URL changes, edit assets/js/data.js (site.canonicalRecordUrl and
 * site.origin / site.basePath), then re-run this script, `npm run build` and
 * `npm run assets:poster` so the poster, PDF and preview all carry the new URL.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "..");

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(REPO, "assets/js/data.js"), "utf8"), sandbox);
const D = sandbox.window.PHARMACY_DATA;

const url = D.site.canonicalRecordUrl;
const dark = "#1f1d1a"; // Ductus --ink
const light = "#fffdf8"; // Ductus --mount

const outDir = path.join(REPO, "assets/img");
fs.mkdirSync(outDir, { recursive: true });

const opts = {
  errorCorrectionLevel: "M",
  margin: 3,
  color: { dark, light }
};

const svg = await QRCode.toString(url, { ...opts, type: "svg", width: 480 });
fs.writeFileSync(path.join(outDir, "qr-pharmacy.svg"), svg);

await QRCode.toFile(path.join(outDir, "qr-pharmacy.png"), url, {
  ...opts,
  type: "png",
  width: 1024
});

console.log(`QR encoded: ${url}`);
console.log("Wrote assets/img/qr-pharmacy.svg and assets/img/qr-pharmacy.png");
