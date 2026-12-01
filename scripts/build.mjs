import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(__dirname, "..", "public");
const DIST = path.resolve(__dirname, "..", "dist");
const PROD_ORIGIN = "https://kmlplastering.co.uk";
const VERCEL_ORIGIN = "https://kmlplastering.vercel.app";

if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.cpSync(SRC, DIST, { recursive: true });

// Mandatory build-time deployment check: verify every local image referenced in HTML exists in DIST
function walkHtmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtmlFiles(full, out);
    else if (entry.isFile() && entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtmlFiles(DIST);
const missing = [];
let checkedRefs = 0;

function verifyLocalAsset(rawUrl, sourcePage) {
  let clean = rawUrl.trim();
  if (!clean || clean.startsWith("data:")) return;
  if (clean.startsWith(`${PROD_ORIGIN}/`)) {
    clean = clean.slice(PROD_ORIGIN.length);
  } else if (clean.startsWith(`${VERCEL_ORIGIN}/`)) {
    clean = clean.slice(VERCEL_ORIGIN.length);
  }
  if (!clean.startsWith("/")) return;
  clean = decodeURIComponent(clean.split("?")[0].split("#")[0]);
  if (!/\.(?:png|jpe?g|webp|gif|svg|ico)$/i.test(clean)) return;

  checkedRefs++;
  const diskPath = path.join(DIST, clean);
  if (!fs.existsSync(diskPath) || fs.statSync(diskPath).size === 0) {
    missing.push(`${path.relative(DIST, sourcePage)} -> ${clean}`);
  }
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  for (const m of html.matchAll(/\b(?:src|href|data-full-src|content)=["']([^"']+)["']/g)) {
    verifyLocalAsset(m[1], file);
  }
  for (const m of html.matchAll(/\bsrcset=["']([^"']+)["']/g)) {
    for (const part of m[1].split(",")) {
      const url = part.trim().split(/\s+/)[0];
      if (url) verifyLocalAsset(url, file);
    }
  }
  for (const m of html.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
    verifyLocalAsset(m[2], file);
  }
}

if (missing.length > 0) {
  console.error("Image deployment check FAILED — missing or empty image assets:\n  " + missing.join("\n  "));
  process.exit(1);
}

console.log(`Built static site into ${DIST} (verified ${checkedRefs} image references across ${htmlFiles.length} pages)`);
