import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const useDist = process.argv.includes("--dist");
const ROOT = path.resolve(__dirname, "..", useDist ? "dist" : "public");
const PORT = Number(process.env.PORT || 3000);

const REDIRECTS = {
  "/external-wall-insulation": "/dry-lining/",
  "/external-wall-insulation/": "/dry-lining/",
  "/weather-resistance-how-wall-rendering-protects-your-home": "/how-exterior-render-protects-your-home/",
  "/weather-resistance-how-wall-rendering-protects-your-home/": "/how-exterior-render-protects-your-home/",
  "/why-silicone-render-is-the-best-choice-for-a-propertys-exterior": "/is-silicone-render-right-for-your-home/",
  "/why-silicone-render-is-the-best-choice-for-a-propertys-exterior/": "/is-silicone-render-right-for-your-home/",
  "/the-process-of-ewi-silicone-render": "/how-silicone-render-is-applied/",
  "/the-process-of-ewi-silicone-render/": "/how-silicone-render-is-applied/"
};

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".eot": "application/vnd.ms-fontobject"
};

const server = http.createServer((req, res) => {
  const parsed = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  let reqPath = decodeURIComponent(parsed.pathname);

  if (REDIRECTS[reqPath]) {
    res.writeHead(301, { Location: REDIRECTS[reqPath] + parsed.search });
    res.end();
    return;
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, "");
  let filePath = path.join(ROOT, safePath);

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    if (!reqPath.endsWith("/")) {
      res.writeHead(301, { Location: reqPath + "/" + parsed.search });
      res.end();
      return;
    }
    filePath = path.join(filePath, "index.html");
  }

  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Cache-Control": "no-cache"
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/ (serving ${ROOT})`);
});
