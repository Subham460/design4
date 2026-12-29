#!/usr/bin/env node
/* Tiny zero-dependency static server for local previews and QA.
 * It mounts the repository under /design4 so URLs match the GitHub Pages
 * project site (https://subham460.github.io/design4/...).
 *
 *   npm run serve            -> http://127.0.0.1:4173/design4/
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const REPO = path.resolve(HERE, "..");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".ico": "image/x-icon"
};

export function startServer({ root = REPO, port = 4174, prefix = "/design4", host = "127.0.0.1" } = {}) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      let url;
      try {
        url = decodeURIComponent((req.url || "/").split("?")[0]);
      } catch {
        res.writeHead(400);
        res.end("bad request");
        return;
      }
      if (url === "/" || url === prefix) {
        res.writeHead(302, { location: prefix + "/pharmacy/" });
        res.end();
        return;
      }
      if (!url.startsWith(prefix + "/")) {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        res.end("not found");
        return;
      }
      let rel = url.slice(prefix.length);
      let file = path.join(root, rel);
      if (rel.endsWith("/")) file = path.join(file, "index.html");
      const resolved = path.resolve(file);
      if (!resolved.startsWith(path.resolve(root) + path.sep) || !fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
        const notFound = path.join(root, "404.html");
        res.writeHead(404, { "content-type": TYPES[".html"] });
        if (fs.existsSync(notFound)) fs.createReadStream(notFound).pipe(res);
        else res.end("not found");
        return;
      }
      res.writeHead(200, {
        "content-type": TYPES[path.extname(resolved)] || "application/octet-stream",
        "cache-control": "no-store"
      });
      fs.createReadStream(resolved).pipe(res);
    });
    server.once("error", reject);
    server.listen(port, host, () => {
      const base = `http://${host}:${port}`;
      resolve({
        server,
        port,
        base,
        url: base + prefix + "/",
        close: () => new Promise((r) => server.close(() => r()))
      });
    });
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4173);
  const { url } = await startServer({ port });
  console.log(`Serving ${REPO} at ${url}`);
}
