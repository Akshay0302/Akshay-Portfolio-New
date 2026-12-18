// Builds a self-hosted static copy of the whole published Framer site.
// Pages (HTML), Framer's JS modules, images, videos and fonts are saved locally and rewritten
// to be served from this site (/f/...). Re-run after publishing changes in Framer:  node build.mjs
import fs from "fs"; import path from "path"
const ORIGIN = process.argv[2] || "https://akshaybhatnagar.framer.website"
const ABS = /https:\/\/framerusercontent\.com\/(?:assets|images|third-party-assets|sites|modules)\/[^"'\s)\\<>`]+|https:\/\/framer\.com\/m\/[^"'\s)\\<>`]+/g
const REL = /["'`](\.{1,2}\/[^"'`\s]+?\.(?:mjs|js|json|css))["'`]/g
const clean = u => u.replace(/&amp;/g, "&").replace(/[,;]+$/, "")
function local(u) {
  if (u.startsWith("https://framer.com/m/")) return "f/" + u.slice("https://framer.com/".length)
  const url = new URL(clean(u)); let p = url.pathname.slice(1)
  if (url.search) { const e = path.extname(p); p = p.slice(0, p.length - e.length) + "~q~" + url.search.slice(1).replace(/[\/\\]/g, "_") + e }
  return "f/" + p
}
const rewrite = t => t.replace(ABS, m => "/" + local(m)).replace(/https:\/\/framerusercontent\.com\/(images|assets|third-party-assets|sites|modules)\//g, "/f/$1/")
const GUESS = /\b[A-Za-z0-9_-]{18,}\.(?:jpg|jpeg|png|webp|gif|avif|mp4|mov|woff2)\b/g
const isText = f => /^f\/m\//.test(f) || /\.(mjs|js|json|css|html)$/.test(f.replace(/~q~[^.]*/, ""))
fs.rmSync("public", { recursive: true, force: true }); fs.mkdirSync("public", { recursive: true })

const seen = new Set(), queue = [], failed = [], guess = new Set()
let bytes = 0, count = 0
const add = u => { u = clean(u); if (u.endsWith("/")) return; const k = local(u); if (!seen.has(k)) { seen.add(k); queue.push(u) } }

// 1. pages
const sm = await (await fetch(ORIGIN + "/sitemap.xml")).text()
const pages = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname)
console.log("pages", pages.length)
for (const p of pages) {
  const html = await (await fetch(ORIGIN + p)).text()
  for (const m of html.matchAll(ABS)) add(m[0])
  const file = p === "/" ? "public/index.html" : "public" + decodeURIComponent(p) + ".html"
  fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, rewrite(html))
}

// icon/code modules that Framer loads at runtime by name (list collected from the live pages, see icons.txt)
if (fs.existsSync("icons.txt")) for (const l of fs.readFileSync("icons.txt", "utf8").split("\n").filter(Boolean)) add("https://framer.com/m/" + l)

// 2. assets and modules (modules are scanned for more references)
const worker = async () => { while (queue.length) {
  const u = queue.pop(), k = local(u), out = path.join("public", k)
  const r = await fetch(u); if (!r.ok) { failed.push(u + " " + r.status); continue }
  fs.mkdirSync(path.dirname(out), { recursive: true })
  if (isText(k)) {
    const t = await r.text()
    for (const m of t.matchAll(ABS)) add(m[0])
    if (!/\.html$/.test(k)) for (const m of t.matchAll(GUESS)) { const dir = /\.(mp4|mov|woff2)$/.test(m[0]) ? "assets" : "images"; guess.add("https://framerusercontent.com/" + dir + "/" + m[0]) }
    for (const m of t.matchAll(REL)) { try { const n = new URL(m[1], u); if (n.hostname === "framerusercontent.com") add(n.href) } catch {} }
    fs.writeFileSync(out, rewrite(t)); bytes += t.length
  } else { const b = Buffer.from(await r.arrayBuffer()); fs.writeFileSync(out, b); bytes += b.length }
  count++
} }
await Promise.all(Array.from({ length: 10 }, worker))
// bare filenames found in JS (URLs built at runtime): fetch the originals, ignore misses
for (const u of guess) add(u)
const missBefore = failed.length
await Promise.all(Array.from({ length: 10 }, worker))
console.log("guessed originals fetched; misses ignored:", failed.length - missBefore); failed.length = missBefore
console.log("files", count, "MB", (bytes / 1e6).toFixed(1), "failed", failed.length); failed.slice(0, 20).forEach(f => console.log(" ", f))
await import("./patches.mjs")
