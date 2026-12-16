// Builds a static copy of the published Framer home page: HTML stays as published,
// images/videos/fonts are saved locally and served from this site.
import fs from "fs"; import path from "path"
const SRC = process.argv[2] || "https://akshaybhatnagar.framer.website/"
const html0 = await (await fetch(SRC)).text()
const re = /https:\/\/framerusercontent\.com\/(assets|images|third-party-assets)\/([^"'\s)\\?#]+)(\?[^"'\s)\\]*)?/g
const files = new Map()
for (const m of html0.matchAll(re)) files.set(m[1] + "/" + m[2], true)
fs.rmSync("public", { recursive: true, force: true }); fs.mkdirSync("public/f", { recursive: true })
let done = 0, bytes = 0
const list = [...files.keys()]
const worker = async () => { while (list.length) { const k = list.pop(); const out = path.join("public/f", k); fs.mkdirSync(path.dirname(out), { recursive: true })
  const r = await fetch("https://framerusercontent.com/" + k); if (!r.ok) { console.log("FAIL", k, r.status); continue }
  const b = Buffer.from(await r.arrayBuffer()); fs.writeFileSync(out, b); bytes += b.length; done++ } }
await Promise.all(Array.from({ length: 10 }, worker))
// rewrite: drop resize query (original file is served), point to /f/
const html = html0.replace(re, (m, a, b) => "/f/" + a + "/" + b)
fs.writeFileSync("public/index.html", html)
console.log("files", done, "MB", (bytes / 1e6).toFixed(1), "html KB", Math.round(html.length / 1024))
