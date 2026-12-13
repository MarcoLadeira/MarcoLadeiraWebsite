// Local static server that mimics GitHub Pages for this repo:
// serves the repo root under /MarcoLadeiraWebsite/, resolves directory indexes,
// and returns 404.html with a 404 status for anything missing.
// Usage: node scripts/serve.mjs [port]
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const BASE = "/MarcoLadeiraWebsite/";
const PORT = Number(process.argv[2] || process.env.PORT || 4173);
// Mirror what Pages leaves out (see _config.yml), plus dotfiles, so local checks see the public site.
const EXCLUDE = (await readFile(join(ROOT, "_config.yml"), "utf8").catch(() => ""))
  .split("\n").map((l) => l.match(/^\s*-\s*(\S+)\s*$/)?.[1]).filter(Boolean);
const hidden = (rel) => rel.split("/").some((part) => part.startsWith(".")) || EXCLUDE.some((x) => (x.endsWith("/") ? rel.startsWith(x) : rel === x));
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".pdf": "application/pdf",
  ".mp4": "video/mp4", ".ico": "image/x-icon",
};

async function resolve(pathname) {
  let p = normalize(decodeURIComponent(pathname)).replace(/^(\.\.[/\\])+/, "");
  let file = join(ROOT, p);
  try {
    const s = await stat(file);
    if (s.isDirectory()) {
      if (!pathname.endsWith("/")) return { redirect: pathname + "/" };
      file = join(file, "index.html");
      await stat(file);
    }
    return { file };
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain" });
    return res.end("Bad request");
  }
  if (url.pathname === "/" || url.pathname === BASE.slice(0, -1)) {
    res.writeHead(301, { Location: BASE });
    return res.end();
  }
  if (!url.pathname.startsWith(BASE)) {
    res.writeHead(404, { "Content-Type": TYPES[".html"] });
    return res.end(await readFile(join(ROOT, "404.html")));
  }
  const r = hidden(decodeURIComponent(url.pathname.slice(BASE.length))) ? null : await resolve(url.pathname.slice(BASE.length - 1));
  if (r?.redirect) {
    res.writeHead(301, { Location: BASE.slice(0, -1) + r.redirect });
    return res.end();
  }
  if (!r) {
    res.writeHead(404, { "Content-Type": TYPES[".html"] });
    return res.end(await readFile(join(ROOT, "404.html")));
  }
  let body = await readFile(r.file);
  const type = TYPES[extname(r.file)] || "application/octet-stream";
  const headers = { "Content-Type": type, "Cache-Control": "no-cache" };
  // The browser seeks within the demo recordings with single byte ranges.
  if (type.startsWith("video/")) {
    headers["Accept-Ranges"]="bytes";
    headers["Content-Length"]=body.length;
    const range=/^bytes=([0-9]+)-([0-9]*)$/.exec(req.headers.range || "");
    if (range) {
      const start=Number(range[1]);
      const end=range[2] ? Math.min(Number(range[2]),body.length-1) : body.length-1;
      if (start>end) {
        res.writeHead(416,{"Content-Range":"bytes */"+body.length});
        return res.end();
      }
      headers["Content-Range"]=`bytes ${start}-${end}/${body.length}`;
      headers["Content-Length"]=end-start+1;
      res.writeHead(206,headers);
      return res.end(body.subarray(start,end+1));
    }
  }
  // Pages compresses text responses; do the same so local Lighthouse runs are comparable.
  if (/^(text|application\/(json|xml)|image\/svg)/.test(type) && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
    body = gzipSync(body);
    headers["Content-Encoding"] = "gzip";
    headers["Vary"] = "Accept-Encoding";
  }
  res.writeHead(200, headers);
  res.end(body);
}).listen(PORT, () => console.log(`Serving ${ROOT} at http://localhost:${PORT}${BASE}`));
