// Tiny preview server for Oddity Atlas: serves the game folder only.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import * as path from "node:path";

const rootDir = path.join(path.dirname(new URL(import.meta.url).pathname), "game");
const listenPort = Number(process.env["PORT"] ?? 8080);

const mimeByExt: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const preview = createServer(async (req, res) => {
  try {
    const asked = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
    const relative = asked === "/" ? "index.html" : asked.replace(/^\/+/, "");
    const target = path.normalize(path.join(rootDir, relative));
    if (!target.startsWith(rootDir + path.sep) && target !== rootDir) {
      res.writeHead(403).end("forbidden");
      return;
    }
    const body = await readFile(target);
    const type = mimeByExt[path.extname(target).toLowerCase()] ?? "application/octet-stream";
    res.writeHead(200, { "content-type": type, "cache-control": "no-store" }).end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" }).end("not found");
  }
});

preview.listen(listenPort, () => {
  console.log(`Oddity Atlas preview at http://localhost:${listenPort}/`);
});
