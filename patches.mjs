// Edits that are made in Framer but cannot be published right now. Applied after every crawl.
// Each patch does nothing once Framer's published site already contains the change.
import fs from "fs"; import path from "path"
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])
const texts = walk("public").filter(f => /\.(html|mjs)$/.test(f))
const log = []

// 1. Aegis videos: compressed versions (same size/quality look, ~70% smaller). old file -> override file
const VIDEOS = { "55hezs1h9BcTsGK596HwkUE5M.mp4": "aegis-hero.mp4", "mxBZwn9ozmm6GxejyhxjFXn7DPI.mp4": "aegis-features.mp4", "BqNF3EKouDJ2cxKJgaBQZdJLpMw.mov": "aegis-phone-main.mp4" }
for (const [oldName, newName] of Object.entries(VIDEOS)) {
  fs.copyFileSync(path.join("overrides", newName), path.join("public/f/assets", newName))
  let n = 0
  for (const f of texts) { const t = fs.readFileSync(f, "utf8"); if (t.includes("/f/assets/" + oldName)) { fs.writeFileSync(f, t.split("/f/assets/" + oldName).join("/f/assets/" + newName)); n++ } }
  if (n) fs.rmSync(path.join("public/f/assets", oldName), { force: true })
  log.push(`video ${oldName} -> ${newName} in ${n} files`)
}

// 2. Dark mode: grey card text (Servives Card 3 and 4) -> secondary text colour token
const OLD = "var(--token-1e82421d-fa51-4ed5-a2bd-940c1445b2cb, rgb(98, 98, 98))", NEW = "var(--token-ca826c3f-3d1b-4c03-a371-5bf026e68e58, rgb(108, 108, 112))"
for (const f of texts.filter(f => f.endsWith(".mjs"))) {
  let t = fs.readFileSync(f, "utf8"), n = 0
  for (const id of ["xjy3Iajxl", "pDHwaOJZb"]) {
    const i = t.indexOf("layoutId:`" + id + "`"); if (i < 0) continue
    const a = t.lastIndexOf("/*#__PURE__*/ m(j,", i), b = t.indexOf("withExternalLayout", i)
    const seg = t.slice(a, b); if (!seg.includes(OLD)) continue
    t = t.slice(0, a) + seg.split(OLD).join(NEW) + t.slice(b); n++
  }
  if (n) { fs.writeFileSync(f, t); log.push(`card text colour fixed (${n}) in ${path.basename(f)}`) }
}
console.log(log.join("\n"))

// 3. Before/after slider handle (BMW): the swipe icon was white-on-white in dark mode. Make it dark in both modes.
{
  const f = "public/f/sites/KsjGLEP6poLIRVufn7sHy/cfLzREZMBE2Ig-AVT776IKTMObfo2dtERW76lIvb0yI.CKPyKyxk.mjs";
  const fs = await import("fs");
  let s = fs.readFileSync(f, "utf8");
  const OLD = "color:`var(--token-370a7263-3c52-4384-bfa1-6e00d5c8156d, rgb(18, 18, 18))`,height:`100%`,iconSearch:`Home`,iconSelection:`Swipe`";
  const NEW = "color:`#121212`,height:`100%`,iconSearch:`Home`,iconSelection:`Swipe`";
  const n = s.split(OLD).length - 1;
  if (n) { fs.writeFileSync(f, s.split(OLD).join(NEW)); console.log("slider handle icon patched:", n); }
}

// 4. Smooth first paint: Framer's server HTML only has the heading text; nav and tiles appear after JS loads.
//    Keep the page invisible until the nav and first-screen images are ready, then fade in (0.6s). Failsafe 4s.
{
  const MARK = "<!--ab-fade-->";
  const SNIP = MARK + `<style>html.ab-wait #main{opacity:0}#main{transition:opacity .6s ease}</style><noscript><style>html.ab-wait #main{opacity:1!important}</style></noscript><script>(function(){var d=document.documentElement;d.classList.add("ab-wait");var done=false,t0=Date.now();function show(){if(done)return;done=true;requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.remove("ab-wait")})})}function ready(){if(!document.querySelector("nav a[href]"))return false;var im=document.images;for(var i=0;i<im.length;i++){var r=im[i].getBoundingClientRect();if(r.width>0&&r.top<innerHeight&&r.bottom>0&&!(im[i].complete&&im[i].naturalWidth>0))return false}return true}var iv=setInterval(function(){if(ready()||Date.now()-t0>4000){clearInterval(iv);show()}},60);window.addEventListener("pageshow",function(e){if(e.persisted)show()})})()</script>`;
  const fs2 = await import("fs"), path2 = await import("path");
  let n = 0;
  for (const f of fs2.readdirSync("public")) {
    if (!f.endsWith(".html")) continue;
    const p = path2.join("public", f); let s = fs2.readFileSync(p, "utf8");
    if (s.includes(MARK) || s.includes("data-ab-static") || !s.includes("</head>")) continue;
    fs2.writeFileSync(p, s.replace("</head>", SNIP + "</head>")); n++;
  }
  if (n) console.log("fade-in added to", n, "pages");
}

// 5. Lucid case study page (rebuilt from build-lucid.mjs so a re-crawl never overwrites it)
await import("./build-lucid.mjs");

// 6. Nav tab "Visuals" is now "Play" (label only; the URL stays /visuals). Year is removed from the case-study header.
{
  const fs3 = await import("fs"), path3 = await import("path");
  const S = "public/f/sites/KsjGLEP6poLIRVufn7sHy/";
  const edit = (file, pairs) => {
    if (!fs3.existsSync(file)) return;
    let s = fs3.readFileSync(file, "utf8"), n = 0;
    for (const [a, b] of pairs) { const c = s.split(a).length - 1; if (c) { s = s.split(a).join(b); n += c; } }
    if (n) { fs3.writeFileSync(file, s); console.log("renamed/edited", n, "in", path3.basename(file)); }
  };
  for (const f of fs3.readdirSync("public").filter(f => f.endsWith(".html")))
    edit("public/" + f, [["Visuals</span></p>", "Play</span></p>"], ["Visuals</h1>", "Play</h1>"], ['<a href="/visuals">Visuals</a>', '<a href="/visuals">Play</a>']]);
  for (const f of fs3.readdirSync(S).filter(f => f.endsWith(".mjs"))) {
    if (f.startsWith("shared-lib")) edit(S + f, [["diiPXt8iL:`Visuals`", "diiPXt8iL:`Play`"]]);
    if (f.startsWith("mO8xA75dwL3s")) edit(S + f, [["defaultProps={title:`Visuals`", "defaultProps={title:`Play`"], ["defaultValue:`Visuals`", "defaultValue:`Play`"], ["title:`Visuals`,width:`100%`", "title:`Play`,width:`100%`"]]);
    if (f.startsWith("kWbyZmRIw")) edit(S + f, [["title||`Visuals`", "title||`Play`"]]);
    if (f.startsWith("CaseHeader")) edit(S + f, [["[`Year`,x],", ""]]);
  }
}

// 7. Frosted nav bar: transparent at the top, frosted (blur + page colour) once you scroll down.
{
  const MARK = "<!--ab-nav2-->";
  const SNIP = MARK + `<script>(function(){function up(e){while(e&&e!==document.body){var p=getComputedStyle(e).position;if((p==="fixed"||p==="sticky")&&e.getBoundingClientRect().height<140)return e;e=e.parentElement}return null}function bars(){var out=[],ns=document.querySelectorAll('nav[aria-label="Main navigation"]');for(var i=0;i<ns.length;i++){var b=up(ns[i]);if(b&&out.indexOf(b)<0)out.push(b)}var t=up(document.elementFromPoint(innerWidth/2,24));if(t&&out.indexOf(t)<0)out.push(t);return out}function apply(){var on=scrollY>8,c=(getComputedStyle(document.body).backgroundColor.match(/[\\d.]+/g)||[255,255,255]),col="rgba("+c[0]+","+c[1]+","+c[2]+",.78)",f=on?"blur(20px) saturate(1.6)":"none",b=bars();for(var i=0;i<b.length;i++){var s=b[i].style;s.transition="background-color .25s ease,backdrop-filter .25s ease,-webkit-backdrop-filter .25s ease";s.backgroundColor=on?col:"transparent";s.backdropFilter=f;s.webkitBackdropFilter=f}}addEventListener("scroll",apply,{passive:true});var n=0,iv=setInterval(function(){apply();if(++n>40)clearInterval(iv)},250)})()</script>`;
  const fs4 = await import("fs");
  let n = 0;
  for (const f of fs4.readdirSync("public")) {
    if (!f.endsWith(".html")) continue;
    const p = "public/" + f; const s = fs4.readFileSync(p, "utf8");
    if (s.includes(MARK) || s.includes("data-ab-static") || !s.includes("</head>")) continue;
    fs4.writeFileSync(p, s.replace("</head>", SNIP + "</head>")); n++;
  }
  if (n) console.log("frosted nav added to", n, "pages");
}
