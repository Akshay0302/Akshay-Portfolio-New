// Edits that are made in Framer but cannot be published right now. Applied after every crawl.
// Each patch does nothing once Framer's published site already contains the change.
import fs from "fs"; import path from "path"
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])
// 0. Undo the version tag on module file names (step 20 puts it back at the end), so the steps below find the original names.
{
  const SV0 = "public/f/sites/KsjGLEP6poLIRVufn7sHy/";
  const tagged = fs.readdirSync(SV0).filter(f => /\.ab[0-9a-f]+\.mjs$/.test(f));
  for (const f of tagged) fs.renameSync(SV0 + f, SV0 + f.replace(/\.ab[0-9a-f]+\.mjs$/, ".mjs"));
  if (tagged.length) for (const f of walk("public").filter(f => /\.(html|mjs)$/.test(f))) {
    const t = fs.readFileSync(f, "utf8"), u = t.replace(/\.ab[0-9a-f]+\.mjs/g, ".mjs"); if (u !== t) fs.writeFileSync(f, u);
  }
}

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
  const MARK = "<!--ab-fade4-->";
  const SNIP = MARK + `<style>html.ab-wait #main{opacity:0}#main{transition:opacity .6s ease}html.ab-wait::before{content:\"\";position:fixed;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;background:url(/f/images/r9KJqzPxJCJqO8UB7ZjOu29t0~q~width=148&height=148.png) center/contain no-repeat;animation:abp 1.2s ease-in-out infinite;z-index:2147483647;pointer-events:none}@keyframes abp{0%,100%{opacity:.35}50%{opacity:1}}</style><noscript><style>html.ab-wait #main{opacity:1!important}</style></noscript><script>(function(){var d=document.documentElement;d.classList.add("ab-wait");try{if(localStorage.getItem("ab-theme")==="dark")d.style.background="#121212"}catch(e){}var done=false,t0=Date.now();function show(){if(done)return;done=true;requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.remove("ab-wait")})})}function ready(){if(!document.querySelector("nav a[href],button[aria-label='Dark mode']"))return false;var im=document.images;for(var i=0;i<im.length;i++){var r=im[i].getBoundingClientRect();if(r.width>0&&r.top<innerHeight&&r.bottom>0&&!(im[i].complete&&im[i].naturalWidth>0))return false}return true}var iv=setInterval(function(){if(ready()||Date.now()-t0>2500){clearInterval(iv);show()}},60);window.addEventListener("pageshow",function(e){if(e.persisted)show()})})()</script>`;
  const fs2 = await import("fs"), path2 = await import("path");
  let n = 0;
  for (const f of fs2.readdirSync("public")) {
    if (!f.endsWith(".html")) continue;
    const p = path2.join("public", f); let s = fs2.readFileSync(p, "utf8");
    if (s.includes(MARK) || s.includes("data-ab-static") || !s.includes("</head>")) continue;
    fs2.writeFileSync(p, s.replace(/<head[^>]*>/, m => m + SNIP)); n++;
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

// 7. "Other projects" strip: left padding aligned to the page content edge, header font (Inter 600, -0.04em) for label and tile names. Sizes untouched.
{
  const MARK = "<!--ab-op2-->";
  const CSS = MARK + `<style>[data-framer-name="Other projects"] [data-framer-name="Label"] p,[data-framer-name="Other projects"] [data-framer-name="Label"] p *,[data-framer-name="Other projects"] div[style*="18px/1.3"]{font-family:'Inter',system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif!important;font-weight:600!important;letter-spacing:-0.04em!important}@media(min-width:768px){[data-framer-name="Other projects"]{padding-left:96px!important}}@media(min-width:1870px){[data-framer-name="Other projects"]{padding-left:160px!important}}</style>`;
  const fs5 = await import("fs");
  let n = 0;
  for (const f of fs5.readdirSync("public")) {
    if (!f.endsWith(".html")) continue;
    const p = "public/" + f, s = fs5.readFileSync(p, "utf8");
    if (s.includes(MARK) || s.includes("data-ab-static") || !s.includes("</head>")) continue;
    fs5.writeFileSync(p, s.replace("</head>", CSS + "</head>")); n++;
  }
  if (n) console.log("other-projects style added to", n, "pages");
}

// 8. Floating "go to top" button: blue background and white icon on hover.
{
  const MARK = "<!--ab-up-->";
  const SEL = `div:has(> div[class$="-container"] > div[style*="contents"] > svg[width="24"][stroke-width="2"])`;
  const CSS = MARK + `<style>${SEL}{transition:background-color .2s ease!important}@media(hover:hover){${SEL}:hover{background-color:#1c8aff!important}${SEL}:hover svg{stroke:#fff!important}}${SEL} svg{transition:stroke .2s ease}</style>`;
  const fs6 = await import("fs");
  let n = 0;
  for (const f of fs6.readdirSync("public")) {
    if (!f.endsWith(".html")) continue;
    const p = "public/" + f, s = fs6.readFileSync(p, "utf8");
    if (s.includes(MARK) || s.includes("data-ab-static") || !s.includes("</head>")) continue;
    fs6.writeFileSync(p, s.replace("</head>", CSS + "</head>")); n++;
  }
  if (n) console.log("go-to-top hover added to", n, "pages");
}

// 9. Footer: remove the "Built in Framer" segment (keeps "Designed by ... · ©MyPortfolio").
{
  const fs7 = await import("fs"), dir = fs7.readdirSync("public/f/sites").map(d => "public/f/sites/" + d + "/");
  let n = 0;
  for (const d of dir) for (const f of fs7.readdirSync(d).filter(f => f.endsWith(".mjs"))) {
    const s = fs7.readFileSync(d + f, "utf8");
    if (!s.includes("Built in ")) continue;
    const t = s.replace(/`   ·   Built in `,\/\*#__PURE__\*\/ [A-Za-z_$]+\(\w+,\{href:`https:\/\/www\.framer\.com[^`]*`,[\s\S]*?children:`Framer`\}\)\}\),`   ·   ©MyPortfolio`/, "`   ·   ©MyPortfolio`");
    if (t !== s) { fs7.writeFileSync(d + f, t); n++; }
  }
  for (const f of fs7.readdirSync("public").filter(f => f.endsWith(".html"))) {
    const s = fs7.readFileSync("public/" + f, "utf8");
    const t = s.replace(/   ·   Built in (?:<!--\$-->)?<a [^>]*>Framer<\/a>(?:<!--\/\$-->)?/g, "");
    if (t !== s) { fs7.writeFileSync("public/" + f, t); n++; }
  }
  if (n) console.log("removed 'Built in Framer' from", n, "files");
}

// 10. Scroll progress line (case studies): grow from the left edge instead of the centre. Not on Home.
{
  const MARK = "<!--ab-prog-->";
  const SNIP = MARK + `<script>(function(){function go(){var n=0;var ds=document.querySelectorAll("div");for(var i=0;i<ds.length;i++){var d=ds[i];if(d.offsetHeight!==2)continue;var c=getComputedStyle(d);if(c.position!=="fixed"||c.overflow!=="hidden")continue;var k=d.firstElementChild;if(k&&getComputedStyle(k).position==="absolute"){k.style.setProperty("transform-origin","0% 50%","important");n++}}return n}var t=0,iv=setInterval(function(){go();if(++t>30)clearInterval(iv)},400);addEventListener("load",go)})()</script>`;
  const fs8 = await import("fs");
  let n = 0;
  for (const f of fs8.readdirSync("public")) {
    if (!f.endsWith(".html") || ["index.html", "lucid-motors.html", "work.html", "contact.html"].includes(f)) continue;
    const p = "public/" + f, s = fs8.readFileSync(p, "utf8");
    if (s.includes(MARK) || s.includes("data-ab-static") || !s.includes("</head>")) continue;
    fs8.writeFileSync(p, s.replace("</head>", SNIP + "</head>")); n++;
  }
  if (n) console.log("progress-line fix added to", n, "pages");
}

// 11. Phone menu drawer: edge to edge, sticky at the top, header row (logo, toggle, cross) stays put, links drop down left-aligned with the logo.
{
  const MARK = "<!--ab-drawer4-->";
  const V = ".framer-CtXdg.framer-v-1c39z5n";
  const CSS = MARK + `<style>@media(max-width:767px){${V}.framer-12442v1{width:100%!important;padding:0!important}` +
    `${V} .framer-18yoazp{position:relative!important;width:100%!important;align-items:flex-start!important;gap:4px!important;padding:0 16px 20px!important;border-radius:0 0 24px 24px!important;background:var(--token-370a7263-3c52-4384-bfa1-6e00d5c8156d,#fff)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:0 18px 24px -14px rgba(0,0,0,.2)!important}` +
    `${V} .framer-18yoazp::after{display:none!important;border:0!important}` +
    `${V} .framer-17qcymg{padding:0!important;height:56px!important;gap:0!important}` +
    `${V} .framer-i8o9xv-container{position:absolute!important;top:14px!important;right:64px!important;order:0!important}` +
    `${V} .framer-168xt0o-container,${V} .framer-veipwj-container,${V} .framer-vu8x87-container,${V} .framer-12to0av-container{align-self:flex-start!important}${V} .framer-168xt0o-container,${V} .framer-veipwj-container,${V} .framer-vu8x87-container,${V} .framer-12to0av-container{margin-left:5px!important}` +
    `}</style>`;
  const fs9 = await import("fs");
  let n = 0;
  for (const f of fs9.readdirSync("public")) {
    if (!f.endsWith(".html")) continue;
    const p = "public/" + f, s = fs9.readFileSync(p, "utf8");
    if (s.includes(MARK) || s.includes("data-ab-static") || !s.includes("</head>")) continue;
    fs9.writeFileSync(p, s.replace("</head>", CSS + "</head>")); n++;
  }
  if (n) console.log("phone drawer style added to", n, "pages");
}

// 12. Project pages: image and video corners are 8px (hero, Other projects tiles and icons keep their own look).
{
  const MARK = "<!--ab-rad-->";
  const vals = [12, 16, 20, 24, 25, 38, 40];
  const attr = vals.flatMap(v => [`[style*="border-radius:${v}px"]`, `[style*="border-radius: ${v}px"]`]).join(",");
  const NOT = `:not(.sh-flat *):not([data-framer-name="Other projects"] *)`;
  const CSS = MARK + `<style>img:is(${attr})${NOT},video:is(${attr})${NOT},div:is(${attr}):has(> img,> video,> div > img,> div > video)${NOT},[data-framer-name="Photo"]${NOT},[data-framer-name="Image"]${NOT},[data-framer-name="Images wrapper"]${NOT}{border-radius:8px!important}</style>`;
  const fs10 = await import("fs");
  let n = 0;
  for (const f of fs10.readdirSync("public")) {
    if (!f.endsWith(".html") || ["index.html", "lucid-motors.html", "work.html", "contact.html"].includes(f)) continue;
    const p = "public/" + f, s = fs10.readFileSync(p, "utf8");
    if (s.includes(MARK) || s.includes("data-ab-static") || !s.includes("</head>")) continue;
    fs10.writeFileSync(p, s.replace("</head>", CSS + "</head>")); n++;
  }
  if (n) console.log("8px image corners added to", n, "pages");
}


// 13. Load the Framer runtime at high priority (it shipped as low) and preload the loader logo.
{
  const fs11 = await import("fs");
  let n = 0;
  for (const f of fs11.readdirSync("public")) {
    if (!f.endsWith(".html")) continue;
    const p = "public/" + f; let s = fs11.readFileSync(p, "utf8"), t = s;
    t = t.replace(/(<link rel="modulepreload"[^>]*?)fetchpriority="low"/g, '$1fetchpriority="high"').replace(/(<script type="module"[^>]*?)fetchpriority="low"/g, '$1fetchpriority="high"');
    if (!t.includes("ab-pl") && t.includes("ab-fade4")) t = t.replace("<!--ab-fade4-->", '<!--ab-pl--><link rel="preload" as="image" href="/f/images/r9KJqzPxJCJqO8UB7ZjOu29t0~q~width=148&height=148.png"><!--ab-fade4-->');
    if (t !== s) { fs11.writeFileSync(p, t); n++; }
  }
  if (n) console.log("priority/preload updated in", n, "pages");
}

// 14. Roles (given by Akshay). AirGlide and 360 Delivery pass `role` to the shared Case header; BVAM already has a Role tile.
{
  const fs14 = await import("fs"), path14 = await import("path");
  const dir = fs14.readdirSync("public/f/sites").map(d => path14.join("public/f/sites", d)).find(d => fs14.statSync(d).isDirectory());
  const jobs = [
    ["category:`In-world interface design`,client:``,deliverables:``,height:`100%`,id:`B6Ev_XJsZ`,intro:``,layoutId:`B6Ev_XJsZ`,name:`Case header`,role:``", "role:`Lead Product Designer`"],
    ["category:`Food delivery`,client:``,deliverables:``,height:`100%`,id:`i74i5KC5J`,intro:``,layoutId:`i74i5KC5J`,name:`Case header`,role:``", "role:`Product Designer`"],
    ["children:`Product Design`})})}),className:`framer-yc3q6c`", "children:`Product and Bag Designer`})})}),className:`framer-yc3q6c`"],
  ];
  let n = 0;
  for (const f of fs14.readdirSync(dir)) {
    if (!f.endsWith(".mjs")) continue;
    const p = path14.join(dir, f); let s = fs14.readFileSync(p, "utf8"), t = s;
    for (const [a, b] of jobs) {
      if (!t.includes(a)) continue;
      const rep = a.startsWith("category:") ? a.replace(/role:``$/, b) : b;
      t = t.replace(a, rep);
    }
    if (t !== s) { fs14.writeFileSync(p, t); n++; }
  }
  let h = fs14.readFileSync("public/backpack-website-design.html", "utf8");
  const h2 = h.replace(/(<span[^>]*>)Product Design(<\/span>)/, "$1Product and Bag Designer$2");
  if (h2 !== h) { fs14.writeFileSync("public/backpack-website-design.html", h2); n++; }
  if (n) console.log("roles applied in", n, "files");
}


// 15. Roles for RealSense (Lead Product Designer) and every Park+ project (Product Designer II).
//     RealSense and Car Servicing use the shared Case header; EZ Brush / Park+ Home / Festive Theme get a Role row cloned from their own first text section.
{
  const fs15 = await import("fs"), path15 = await import("path");
  const dir = fs15.readdirSync("public/f/sites").map(d => path15.join("public/f/sites", d)).find(d => fs15.statSync(d).isDirectory());
  const propJobs = [
    ["category:`Extended reality`,client:``,deliverables:``,height:`100%`,id:`Mo7vjX6p7`,intro:``,layoutId:`Mo7vjX6p7`,name:`Case header`,role:``", "role:`Lead Product Designer`"],
    ["layoutId:`W3UMaNYxg`,name:`Case header`,role:`Product Design + UX Design`", "layoutId:`W3UMaNYxg`,name:`Case header`,role:`Product Designer II`"],
  ];
  const rowPages = [["Smart Brush App", "Description"], ["App home page", "Description"], ["Festive theme UI", "Objective"]];
  const ROLE = "Product Designer II";
  const skip = (s, k) => { const q = s[k]; k++; while (s[k] !== q) { if (s[k] === "\\") k++; k++; } return k; };
  const matchEnd = (s, i) => {
    let depth = 0;
    for (let k = i; k < s.length; k++) {
      const c = s[k];
      if (c === "`" || c === '"' || c === "'") { k = skip(s, k); continue; }
      if (c === "{" || c === "[" || c === "(") depth++;
      else if (c === "}" || c === "]" || c === ")") { depth--; if (depth === 0) return k; }
    }
    return -1;
  };
  const splitTop = (s) => { const parts = []; let depth = 0, from = 0; for (let k = 0; k < s.length; k++) { const c = s[k]; if (c === "`" || c === '"' || c === "'") { k = skip(s, k); continue; } if (c === "{" || c === "[" || c === "(") depth++; else if (c === "}" || c === "]" || c === ")") depth--; else if (c === "," && depth === 0) { parts.push(s.slice(from, k)); from = k + 1; } } parts.push(s.slice(from)); return parts; };
  let n = 0;
  for (const f of fs15.readdirSync(dir)) {
    if (!f.endsWith(".mjs")) continue;
    const p = path15.join(dir, f); let s = fs15.readFileSync(p, "utf8"), t = s;
    for (const [a, b] of propJobs) if (t.includes(a)) t = t.replace(a, b);
    const pg = rowPages.find(r => t.includes("children:`" + r[0] + "`"));
    if (pg && !t.includes("ab-role-row") && t.split("children:`" + pg[1] + "`").length === 2) {
      const d = t.indexOf("children:`" + pg[1] + "`");
      const nm = t.lastIndexOf('"data-framer-name":`Section`', d);
      const callStart = t.lastIndexOf("/*#__PURE__*/ ", nm) + 14;
      const paren = t.indexOf("(", callStart), end = matchEnd(t, paren);
      if (nm > 0 && end > d) {
        const orig = t.slice(callStart, end + 1);
        let copy = orig.replace("children:`" + pg[1] + "`", "children:`Role`");
        // find the paragraph text(s): every h4 (preset YckFIlg3V) text in the copy
        const re = /"data-styles-preset":`YckFIlg3V`,style:\{[^{}]*\},children:`([^`]*)`/g;
        const texts = [...new Set([...copy.matchAll(re)].map(m => m[1]))];
        if (texts.length) {
          copy = copy.split("children:`" + texts[0] + "`").join("children:`" + ROLE + "`");
          // extra lines (Festive has two sentences plus a spacer): keep only the first element of the paragraph array
          const arr = copy.indexOf("{children:[/*#__PURE__*/ a(`h4`");
          if (arr > -1) {
            const a0 = arr + 10, a1 = matchEnd(copy, a0);
            const first = splitTop(copy.slice(a0 + 1, a1))[0];
            copy = copy.slice(0, a0) + first + copy.slice(a1 + 1);
          }
          copy = copy.replace('"data-framer-name":`Section`', '"data-framer-name":`Section`,"data-ab-role-row":``');
          t = t.slice(0, callStart) + copy + ", /*#__PURE__*/ " + orig + t.slice(end + 1) + "\n/* ab-role-row */";
        }
      }
    }
    if (t !== s) { fs15.writeFileSync(p, t); n++; }
  }
  if (n) console.log("roles (2) applied in", n, "files");
}

// 15b. Tighten the gap under the new Role row on EZ Brush / Park+ Home / Festive Theme (page gap is 120 / 64 / 40px).
{
  const fs16 = await import("fs");
  const CSS = '<!--ab-role--><style>@media(min-width:1440px){[data-ab-role-row]{margin-bottom:-72px}}@media(min-width:768px) and (max-width:1439px){[data-ab-role-row]{margin-bottom:-24px}}</style>';
  let n = 0;
  for (const f of ["EZ-Brush", "Park+-App-homepage", "Festive-theme-UI"]) {
    const p = "public/" + f + ".html"; let h = fs16.readFileSync(p, "utf8");
    if (h.includes("<!--ab-role-->")) continue;
    fs16.writeFileSync(p, h.replace("</head>", CSS + "</head>")); n++;
  }
  if (n) console.log("role-row spacing added to", n, "pages");
}

// 16. iPhone/iPad ignore web-page volume control (and YouTube's setVolume), so the Play page volume row can't work there. Hide it on iOS only.
{
  const fs17 = await import("fs");
  const SNIP = '<!--ab-ios-vol--><script>(function(){var u=navigator.userAgent;if(/iP(hone|ad|od)/.test(u)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1))document.documentElement.classList.add("ab-ios")})()</script><style>html.ab-ios div:has(>input[aria-label="Volume"]){display:none!important}</style>';
  let n = 0;
  for (const f of ["visuals", "play", "about"]) {
    const p = "public/" + f + ".html"; if (!fs17.existsSync(p)) continue; const h = fs17.readFileSync(p, "utf8");
    if (h.includes("<!--ab-ios-vol-->")) continue;
    fs17.writeFileSync(p, h.replace("</head>", SNIP + "</head>")); n++;
  }
  if (n) console.log("iOS volume row hidden on", n, "pages");
}

// 17. Play page: the CD and the two cassette reels turn while a song plays.
//     The wall picture is partly see-through there, so each spinning sprite is cut from it and pre-blended onto the wall colour (opaque, feathered edge):
//     its edge then cross-fades into the original picture with no seam. Spin logic: overrides/abmech.js.txt.
{
  const fs18 = await import("fs"), path18 = await import("path");
  const sharp = (await import("sharp")).default;
  const IMG = "public/f/images/";
  // [name, x0, y0, size, radius]  (image pixels; centre = x0 + size/2, y0 + size/2)
  const D = [["cd", 853, 72, 245, 120], ["reelL", 902, 564, 47, 21], ["reelR", 993, 564, 47, 21]];
  const clamp = v => Math.max(0, Math.min(1, v));
  if (!fs18.existsSync(IMG + "abwall-cd.webp")) {
    const { data, info } = await sharp(IMG + "Fufxdgv02BNuSMowuKKFhjUnpCU.webp").ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const W = info.width;
    for (const [name, x0, y0, size, rs] of D) {
      const sp = Buffer.alloc(size * size * 4), c = size / 2;
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const si = ((y0 + y) * W + (x0 + x)) * 4, o = (y * size + x) * 4, d = Math.hypot(x + .5 - c, y + .5 - c);
        const a = data[si + 3] / 255, t = (y0 + y) / 950;                     // wall gradient: rgb(246,246,244) -> rgb(236,236,233) top to bottom
        const wall = [246 - 10 * t, 246 - 10 * t, 244 - 11 * t];
        for (let ch = 0; ch < 3; ch++) sp[o + ch] = Math.round(data[si + ch] * a + wall[ch] * (1 - a));
        sp[o + 3] = Math.round(255 * clamp((rs + 1 - d) / 3));
      }
      await sharp(sp, { raw: { width: size, height: size, channels: 4 } }).webp({ lossless: true }).toFile(IMG + "abwall-" + name + ".webp");
    }
    console.log("CD and reel sprites generated");
  }
  const dir = fs18.readdirSync("public/f/sites").map(d => path18.join("public/f/sites", d)).find(d => fs18.statSync(d).isDirectory());
  const code = fs18.readFileSync("overrides/abmech.js.txt", "utf8").trim();
  let n = 0;
  for (const f of fs18.readdirSync(dir)) {
    if (!f.endsWith(".mjs")) continue;
    const p = path18.join(dir, f); let s = fs18.readFileSync(p, "utf8");
    if (!s.includes("Wall-mounted turntable") || s.includes("function abMech")) continue;
    const a = "maxWidth:`none`,display:`block`,pointerEvents:`none`}}),m>=0&&";
    const b = "function S({wallW:e,audioUrl:t,first:a}){";
    if (!s.includes(a) || !s.includes(b)) { console.log("abMech: anchors not found in", f); continue; }
    s = s.replace(a, "maxWidth:`none`,display:`block`,pointerEvents:`none`}}),/*#__PURE__*/ s(abMech,{k:o.k,sx:o.sx,sy:o.sy,playing:A.playing,cur:A.cur,dur:A.dur}),m>=0&&");
    s = s.replace(b, code + "\n" + b);
    fs18.writeFileSync(p, s); n++;
  }
  if (n) console.log("CD and cassette reels animated in", n, "file");
}

// 18. Resume PDF: the one-page resume replaces the old file (new filename, because /f/ is cached for a year).
{
  const fs19 = await import("fs"), path19 = await import("path");
  const OLD = "3zUuozTahW7QdlcsWxtuOW30gc.pdf", NEW = "Akshay_Bhatnagar_Resume.pdf";
  fs19.copyFileSync("overrides/" + NEW, "public/f/assets/" + NEW);
  let n = 0;
  const swap = p => { let s = fs19.readFileSync(p, "utf8"); if (s.includes(OLD)) { fs19.writeFileSync(p, s.split(OLD).join(NEW)); n++; } };
  for (const f of fs19.readdirSync("public")) if (f.endsWith(".html")) swap(path19.join("public", f));
  const dir = fs19.readdirSync("public/f/sites").map(d => path19.join("public/f/sites", d)).find(d => fs19.statSync(d).isDirectory());
  for (const f of fs19.readdirSync(dir)) if (f.endsWith(".mjs")) swap(path19.join(dir, f));
  if (n) console.log("resume link updated in", n, "files");
}

// 19. The Play page lives at /play (was /visuals). /visuals redirects to it (vercel.json), so old links keep working.
{
  const fs20 = await import("fs"), path20 = await import("path");
  if (fs20.existsSync("public/visuals.html")) fs20.renameSync("public/visuals.html", "public/play.html");
  let n = 0;
  const swap = (p, pairs) => { let s = fs20.readFileSync(p, "utf8"), t = s; for (const [a, b] of pairs) t = t.split(a).join(b); if (t !== s) { fs20.writeFileSync(p, t); n++; } };
  for (const f of fs20.readdirSync("public")) if (f.endsWith(".html"))
    swap(path20.join("public", f), [['href="./visuals"', 'href="./play"'], ['href="/visuals"', 'href="/play"'], ["framer.website/visuals", "framer.website/play"]]);
  const dir = fs20.readdirSync("public/f/sites").map(d => path20.join("public/f/sites", d)).find(d => fs20.statSync(d).isDirectory());
  for (const f of fs20.readdirSync(dir)) if (f.startsWith("script_main")) swap(path20.join(dir, f), [["path:`/visuals`", "path:`/play`"]]);
  if (n) console.log("Play page address changed to /play in", n, "files");
}

// 20. Cache busting. /f/ is cached for a year, and these module files are edited in place by the steps above,
//     so a browser that already has an old copy would keep showing old text (the nav said "Visuals" after hydration).
//     Every module gets a version tag in its file name, computed from the modules' content, so it changes by itself whenever a module changes.
{
  const SV = "public/f/sites/KsjGLEP6poLIRVufn7sHy/";
  const names = fs.readdirSync(SV).filter(f => f.endsWith(".mjs") && !/\.ab[0-9a-f]+\.mjs$/.test(f));
  const VER = (await import("crypto")).createHash("sha1").update(names.sort().map(f => f + fs.readFileSync(SV + f, "utf8")).join("\n")).digest("hex").slice(0, 10);
  const map = new Map(names.map(f => [f, f.slice(0, -4) + ".ab" + VER + ".mjs"]));
  const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp("(?<![A-Za-z0-9_.\\-])(" + [...map.keys()].sort((a, b) => b.length - a.length).map(esc).join("|") + ")", "g");
  for (const f of walk("public").filter(f => /\.(html|mjs)$/.test(f))) {
    const t = fs.readFileSync(f, "utf8"), u = t.replace(re, (_, m) => map.get(m)); if (u !== t) fs.writeFileSync(f, u);
  }
  for (const [a, b] of map) fs.renameSync(SV + a, SV + b);
  console.log("module files versioned:", map.size);
}
