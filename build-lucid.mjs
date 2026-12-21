// Generates public/lucid-motors.html: the Lucid case study, in the same format as Park+ and BMW.
// Static page (no Framer runtime). Copy lives in this file.
import fs from "fs";
const fonts = fs.readFileSync("lucid-fonts.css", "utf8");
const logo = fs.readFileSync("overrides/lucid-logo.svg", "utf8").replace(/ style="[^"]*"/, ' class="logo"');

const meta = [
  ["Timeline", "June 2025 – Present"],
  ["Role", "Product Designer II"],
  ["Team", "Engineering, Product, Localization"],
  ["Deliverables", "UX design, interaction flows, Figma libraries"],
];

const work = [
  { tag: "Air", title: "Air UX 3.0", img: "/f/lucid/air-ux.webp",
    p: ["Elevating Lucid Air’s in-car experience with Air UX 3.0.",
        "I worked with the localization team and Engineering to confirm that KSA behaviors match the approved design documentation. I unblocked developers, supported the implementation of my owned features, and raised UX gaps early."],
    link: ["Read the full article", "https://lucidmotors.com/stories/lucid-air-ux-3-0"] },
  { tag: "Mobile app", title: "Lucid Mobile App", img: "/f/lucid/mobile-app.webp",
    p: ["I own the Lucid mobile toolkit and the majority of in-app features, including Service Scheduling and the overall interface.",
        "I also keep the design system up to date, support cross-functional teams, and created new layouts for foldable devices so the app stays efficient across screen ratios."],
    link: ["View the Lucid App guide", "https://lucidmotors.com/knowledge/ownership/lucid-app/the-basics/the-lucid-app"] },
  { tag: "Gravity", title: "Gravity new release", img: "/f/lucid/gravity.webp",
    p: ["I designed Navigation and many more products for the Gravity release.",
        "I work with the navigation engineering team and the product manager, review the work at every step, and keep the navigation library in Figma up to date as the source of truth."],
    link: ["Read the full article", "https://lucidmotors.com/stories/lucid-gravity-ux-3-6"] },
];


const photos = [
  ["/f/lucid/photo-1.webp", ""], ["/f/lucid/photo-2.webp", ""], ["/f/lucid/photo-3.webp", ""],
  ["/f/lucid/skyline.webp", "Shot on iPhone by Akshay"],
];

const others = [
  ["Park+", "/Car-servicing", "/f/images/jIs1Vw8OWJedzJ55Qbh5afYJanU~q~scale-down-to=1600.png"],
  ["BMW", "/bmw-case-study", "/f/images/1RSBnrURR79qM4GgbewDw5tcf3Q~q~scale-down-to=800.webp"],
  ["Aegis", "/aegis", "/f/images/xndZkrpiPfbwTQ9cvmnwws3VLE~q~scale-down-to=800.png"],
  ["AirGlide", "/airglide", "/f/images/rvO2y9yi2kgjxMx0JDoZnfYK7Y~q~scale-down-to=800.jpg"],
  ["RealSense", "/realsense-xr", "/f/images/vxye3ZkFbpUb2zOaS3WlE1iLYGI~q~scale-down-to=800.webp"],
  ["360 Delivery", "/360-Delivery", "/f/images/4lQWKtDaAymxN58NUDJdG1az1UA~q~scale-down-to=1024.png"],
  ["Travel", "/travel-website-redesign", "/f/images/iJrghARjj5pU854e9PjwpYGya3U~q~scale-down-to=800.webp"],
  ["BVAM", "/backpack-website-design", "/f/images/9ImvSn4kuNDPvtU2qY5kaqfc~q~scale-down-to=800.png"],
  ["EZ Brush", "/EZ-Brush", "/f/images/zoZZCUmXAeVa21yZwmFuCABwmoQ~q~scale-down-to=1600.webp"],
  ["Festive Theme", "/Festive-theme-UI", "/f/images/jIs1Vw8OWJedzJ55Qbh5afYJanU~q~scale-down-to=1600.png"],
];

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const sec = (n, tag, title, sub, inner, cls = "", w = "wrap") => `
<section class="sec ${cls}"><div class="${w}"><p class="eyebrow">${n} — ${tag}</p><h2>${title}</h2>${sub ? `<p class="sub">${sub}</p>` : ""}${inner}</div></section>`;

const html = `<!DOCTYPE html>
<html lang="en" data-ab-static>
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lucid Motors – Akshay Bhatnagar Portfolio</title>
<meta name="description" content="Product Designer II at Lucid Motors: in-car and mobile app experiences for Lucid Air, Gravity and the Lucid app.">
<script>try{if(localStorage.getItem("ab-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}</script>
<style>
${fonts}
:root{--bg:#fff;--fg:#000;--mute:#6c6c70;--line:#e5e5ea;--band:#f2f2f7;--blue:#1c8aff;--pill:#e5e5ea}
html.dark{--bg:#121212;--fg:#fff;--mute:#999;--line:#2c2c2e;--band:#1a1a1a;--pill:#3a3a3c}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--fg);font-family:"DM Sans",system-ui,sans-serif;font-size:21px;line-height:1.4;-webkit-font-smoothing:antialiased;opacity:0;animation:in .6s ease .05s forwards}
@keyframes in{to{opacity:1}}
a{color:inherit}
img{display:block;max-width:100%}
.wrap{max-width:1440px;margin:0 auto;padding:0 96px}
/* nav */
nav.top .ab{position:absolute;left:96px;top:-2px;width:74px;height:74px;display:block}nav.top .ab img{width:100%;height:100%;display:block}
nav.top{position:fixed;inset:0 0 auto 0;height:70px;z-index:20;display:flex;align-items:center;justify-content:flex-end;gap:24px;padding:0 96px;font-family:"IBM Plex Mono",monospace;font-size:16px;color:#fff;transition:background .25s,color .25s}
nav.top.solid{background:var(--bg);color:var(--fg)}
nav.top a{text-decoration:none}
nav.top .links{display:flex;gap:24px}
nav.top .links a{display:block;height:22px;overflow:hidden;color:inherit;text-decoration:none}
nav.top .links .r{position:relative;top:1px;display:block;transition:transform .4s cubic-bezier(.44,0,.56,1)}
nav.top .links .r i{display:block;height:22px;line-height:22px;font-style:normal}
nav.top .links .r i+i{opacity:.6;color:#3a3a3c}
html.dark nav.top .links .r i+i{color:#e5e5ea}
nav.top:not(.solid) .links .r i+i{color:inherit}
@media(hover:hover){nav.top .links a:hover .r{transform:translateY(-22px)}}
.burger{display:none;background:none;border:0;color:inherit;width:32px;height:32px;padding:0;margin:0 0 0 -8px;cursor:pointer;position:relative;flex:none}
.burger span{position:absolute;left:4px;width:24px;height:2px;background:currentColor;border-radius:10px;transition:transform .25s,top .25s,opacity .2s,left .25s,width .25s}
.burger span:nth-child(1){top:7px}.burger span:nth-child(2){top:15px}.burger span:nth-child(3){top:23px}
nav.open .burger span:nth-child(1){top:15px;left:3px;width:26px;transform:rotate(45deg)}nav.open .burger span:nth-child(2){opacity:0}nav.open .burger span:nth-child(3){top:15px;left:3px;width:26px;transform:rotate(-45deg)}
/* hero */
.hero{position:relative;height:100vh;height:100svh;min-height:560px;overflow:hidden}
.hero .hbg{position:absolute;inset:0;background:#111 center/cover url(/f/lucid/hero.jpg);transform-origin:50% 0;will-change:transform}
.hero .logo{position:absolute;left:50%;bottom:max(48px,5svh);z-index:2;transform:translateX(-50%);width:clamp(150px,12vw,190px);height:auto}
/* header */
.head{padding:64px 0 0}
h1{font-family:Inter,sans-serif;font-weight:600;font-size:52px;line-height:1.1;letter-spacing:-.04em}
.tag{font-weight:600;margin-top:24px}
.hgrid{display:grid;grid-template-columns:1fr 461px;gap:50px;margin-top:40px}
.hgrid p+p{margin-top:12px}
.meta{display:grid;grid-template-columns:1fr 1fr;gap:40px 20px;align-content:start}
.lbl,.eyebrow{font-family:"IBM Plex Mono",monospace;font-size:12px;line-height:15px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute)}
.meta dd{margin-top:3px}
.nda{margin-top:48px;padding-top:24px;border-top:1px solid var(--line);color:var(--mute)}
.video{margin-top:32px;aspect-ratio:16/9;border-radius:8px;overflow:hidden;background:#000}
.video iframe{width:100%;height:100%;border:0}
/* sections */
.sec{padding:72px 0 0}
.sec .wrap>.eyebrow{border-top:1px solid var(--line);padding-top:53px}
h2{font-family:Inter,sans-serif;font-weight:600;font-size:43px;line-height:1.05;letter-spacing:-.04em;margin-top:10px}
.sub{font-weight:600;margin-top:16px}
.body{margin-top:12px;max-width:760px}
.body p+p{margin-top:12px}
/* zig-zag */
.zz{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;margin-top:56px}
.zz:nth-of-type(even) .zt{order:2}
.zz img{width:100%;border-radius:8px;aspect-ratio:3/2;object-fit:cover}
.zz .t2{font-family:Inter,sans-serif;font-weight:600;font-size:43px;line-height:1.05;letter-spacing:-.04em;margin-top:10px}
.zz p.b{margin-top:16px}
.zz a.l{display:inline-block;margin-top:20px;color:var(--blue);font-weight:600;text-decoration:none}
.zz a.l:hover{text-decoration:underline}
/* list */
.rows{margin-top:40px;border-top:1px solid var(--line)}
.row{display:grid;grid-template-columns:340px 1fr;gap:48px;padding:28px 0;border-bottom:1px solid var(--line)}
.row b{font-weight:600}
/* photos */
.photos{display:grid;gap:24px;margin-top:40px}
.photos figure img{width:100%;border-radius:8px}
.photos figcaption{margin-top:10px;font-size:16px;color:var(--mute)}
/* other projects */
.others{margin-top:120px;background:var(--band);padding:96px 0 80px}
.others .lab{padding:0 96px;font:600 14px Inter,sans-serif;letter-spacing:-.04em;text-transform:uppercase;color:var(--mute)}
.strip{display:flex;gap:30px;overflow-x:auto;scroll-snap-type:x mandatory;padding:36px 48px 8px 96px;scrollbar-width:none}
.strip{scroll-padding-left:96px}.strip::-webkit-scrollbar{display:none}
.strip a{flex:0 0 440px;scroll-snap-align:start;text-decoration:none}
.strip img{width:100%;aspect-ratio:3/2;object-fit:cover}
.strip span{display:block;margin-top:8px;font-family:Inter,sans-serif;font-weight:600;letter-spacing:-.04em;font-size:18px}
footer{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:143px 96px 128px;color:var(--mute);font:500 16px/28px 'DM Sans',system-ui,sans-serif;letter-spacing:-.25px}
footer .cr{margin:0}
footer a.in{display:inline-flex;align-items:center;gap:19px;height:44px;box-sizing:border-box;padding:0 22px 0 33px;border-radius:999px;background:var(--blue);color:#fff;text-decoration:none;font:600 20px/20px 'DM Sans',system-ui,sans-serif;letter-spacing:-.25px;white-space:nowrap}
footer a.in svg{width:16px;height:16px;fill:#fff;flex:none}
footer .cr a{color:var(--blue);text-decoration:none}
.prog{position:fixed;top:70px;left:0;height:2px;width:0;background:var(--blue);z-index:21;border-radius:20px}
.top-btn{position:fixed;right:96px;bottom:32px;width:48px;height:48px;border-radius:50%;background:var(--pill);display:grid;place-items:center;text-decoration:none;opacity:0;pointer-events:none;transition:opacity .25s;z-index:15}
.top-btn.on{opacity:1;pointer-events:auto}
.top-btn{transition:opacity .25s,background-color .2s}.top-btn svg{transition:stroke .2s}
@media(hover:hover){.top-btn:hover{background:#1c8aff;color:#fff}.top-btn:hover svg{stroke:#fff}}
/* tablet */
@media (max-width:1100px){
 .wrap{padding:0 64px}.others .lab{padding:0 64px}.strip{padding-left:64px;scroll-padding-left:64px}footer{padding:143px 64px 128px}.top-btn{right:64px}
 .hgrid{grid-template-columns:1fr}.wrap.pin{grid-template-columns:1fr 300px;gap:40px}.zz{gap:32px}.row{grid-template-columns:240px 1fr;gap:32px}
 .strip a{flex-basis:380px}
}
/* phone */
@media (max-width:767px){
 body{font-size:17px}
 .wrap{padding:0 16px}nav.top{padding:0 16px;height:56px}.prog{top:56px}nav.top .ab{left:16px;top:2px;width:52px;height:52px}footer{padding:48px 16px 112px;flex-direction:column-reverse;align-items:flex-start;gap:19px;letter-spacing:-.15px}footer a.in{font-size:16px;line-height:19.2px}.top-btn{right:16px}
 nav.top .links{display:none}.burger{display:block}
 nav.top.open{background:var(--bg);color:var(--fg);height:auto;display:grid;grid-template-columns:1fr auto auto;grid-template-rows:56px auto;column-gap:20px;align-items:center;padding:0 16px;border-radius:0 0 24px 24px;box-shadow:0 14px 30px rgba(0,0,0,.14)}
 nav.top.open .links .r i+i{display:none}nav.top.open .links a{height:auto;overflow:visible}nav.top.open .links .r i{height:auto;line-height:31px}nav.top.open .links .r{transform:none!important}nav.top.open .links{display:flex;flex-direction:column;align-items:flex-start;gap:4px;grid-column:1/-1;grid-row:2;width:100%;font-size:16px;padding:0 0 20px 5px;box-sizing:border-box}
 html:has(nav.open) .prog{display:none}
 nav.top.open .tg{grid-column:2;grid-row:1}nav.top.open .burger{grid-column:3;grid-row:1}
 .hero{height:56vh;min-height:360px}
 .head{padding-top:40px}
 h1{font-size:34px}h2,.zz .t2{font-size:34px}
 .hgrid{margin-top:24px}.meta{gap:32px 16px}
 .sec{padding-top:48px}.sec .wrap>.eyebrow{padding-top:36px}
 .zz{grid-template-columns:1fr;gap:20px;margin-top:40px}.zz:nth-of-type(even) .zt{order:0}
 .wrap.pin{display:block}.pin .pside{display:none}.pcol .sec:first-child .inner::after{content:"";display:block;margin-top:32px;aspect-ratio:16/9;border-radius:8px;background:center/cover url(/f/lucid/team.webp)}
 .others{padding:64px 0 56px;margin-top:80px}.others .lab{padding:0 16px}.strip{padding:28px 16px 8px;gap:20px;scroll-padding-left:16px}.strip a{flex-basis:280px}.strip span{font-size:16px}

}
/* pinned side image */
.pin{display:grid;grid-template-columns:1fr 440px;gap:64px;align-items:start}
.pside{position:sticky;top:104px;padding-top:72px}
.pside img{width:100%;border-radius:8px}
.pin .sec .inner>.eyebrow,.sec .inner>.eyebrow{border-top:1px solid var(--line);padding-top:53px}
.pin .body{max-width:none}
/* edit mode (?edit) */
.edbar{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:50;display:flex;gap:10px;align-items:center;background:#111;color:#fff;padding:10px 14px;border-radius:14px;font:500 14px "DM Sans",sans-serif;box-shadow:0 8px 30px #0006}
.edbar button{background:#1c8aff;color:#fff;border:0;border-radius:9px;padding:8px 12px;font:600 14px "DM Sans",sans-serif;cursor:pointer}
.edbar button.g{background:#3a3a3c}
.editing .ed:hover{outline:2px dashed #1c8aff;outline-offset:4px;cursor:text}
.editing .ed:focus{outline:2px solid #1c8aff;outline-offset:4px}
.editing .ed.changed{background:#1c8aff1a}
@media (prefers-reduced-motion:reduce){body{animation:none;opacity:1}html{scroll-behavior:auto}}
</style>
</head>
<body>
<div class="prog" id="prog"></div>
<nav class="top" id="nav" aria-label="Main navigation">
 <a class="ab" href="/#home" aria-label="Akshay Bhatnagar, home"><img src="/f/images/r9KJqzPxJCJqO8UB7ZjOu29t0.png" alt="AB" width="74" height="74"></a>
 <div class="links"><a href="/work"><span class="r"><i>Work</i><i>Work</i></span></a><a href="/visuals"><span class="r"><i>Play</i><i>Play</i></span></a><a href="/about"><span class="r"><i>About</i><i>About</i></span></a><a href="/f/assets/3zUuozTahW7QdlcsWxtuOW30gc.pdf"><span class="r"><i>Resume</i><i>Resume</i></span></a></div>
 <button class="tg" id="tg" type="button" role="switch" aria-checked="false" aria-label="Dark mode" style="position: relative; display: block; width: 46px; height: 28px; padding: 0px; border-width: medium; border-style: none; border-color: currentcolor; border-image: none; border-radius: 14px; cursor: pointer; background: rgb(233, 233, 234); transition: background-color 0.25s; -webkit-tap-highlight-color: transparent; flex-shrink: 0;"><span style="position: absolute; top: 2px; inset-inline-start: 2px; width: 24px; height: 24px; border-radius: 12px; background: rgb(255, 255, 255); box-shadow: rgba(0, 0, 0, 0.15) 0px 3px 8px, rgba(0, 0, 0, 0.16) 0px 1px 1px, rgba(0, 0, 0, 0.1) 0px 3px 1px; transition: inset-inline-start 0.25s cubic-bezier(0.3, 0.7, 0.4, 1); display: flex; align-items: center; justify-content: center;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FF9F0A" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="#FF9F0A" stroke="none"></circle><path d="M12 1.5v2.2M12 20.3v2.2M1.5 12h2.2M20.3 12h2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"></path></svg></span></button>
 <button class="burger" id="bg" aria-label="Menu"><span></span><span></span><span></span></button>
</nav>

<header class="hero" role="img" aria-label="Lucid Air driving through the desert"><div class="hbg">${logo}</div></header>

<main>
<section class="head"><div class="wrap">
 <h1>Lucid Motors</h1>
 <p class="tag">Designing in-car and mobile app experiences for Lucid, with a focus on RTL (right-to-left) design.</p>
 <div class="hgrid">
  <div class="body" style="margin:0;max-width:680px">
   <p>Lucid Motors is a California-based automotive startup developing some of the world’s leading electric vehicles.</p>
   <p>I joined as a Product Designer II in June 2025. I design for the in-car screens and the Lucid mobile app, and I work with Engineering, Product and Localization to take features from idea to release.</p>
  </div>
  <dl class="meta">${meta.map(([k, v]) => `<div><dt class="lbl">${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
 </div>
 <p class="nda">All the products shown here are under NDA. Please watch the walkthrough at the end of this page of the latest UX refresh our team worked on.</p>
</div></section>

${sec("01", "Journey", "How my Journey at Lucid unfolded", "From joining Midsize SOP to owning Navigation", `
<div class="zz"><div class="zt"><div class="body" style="margin:0">
<p>Since joining Lucid Motors in June 2025, I’ve contributed to UX across multiple vehicle platforms. My biggest contribution was establishing KSA RTL design guidelines, collaborating with Localization to create intuitive in-car experiences for Middle Eastern users. I also helped fellow designers apply these guidelines, ensuring consistency across projects.</p>
<p>Partway through the year I started owning Navigation, then took the feature over fully. From there the work grew to mobile and foldable layouts, the Air and Gravity releases, and a configurator we built in-house with AI.</p></div></div>
<img src="/f/lucid/portrait.webp" alt="Akshay at the Lucid showroom" loading="lazy" style="aspect-ratio:4/3;object-position:50% 20%"></div>`)}

${sec("02", "Working style", "Moving fast without losing the thread", "Close deadlines, early alignment, clear documentation", `
<div class="body"><p>Work at Lucid moves quickly and deadlines are tight. I stay on point by aligning stakeholders early, defining the task and the flow before I design screens, and updating designs the moment a UX gap shows up. That reduced late-stage rework.</p>
<p>I keep Figma files and documentation accurate so engineers can rely on them. I answer engineering questions quickly and raise issues early.</p></div>`)}

${sec("03", "Work", "Selected work", "Air, the Lucid app and Gravity", work.map(w => `
<div class="zz"><div class="zt"><p class="eyebrow">${w.tag}</p><h3 class="t2">${w.title}</h3>${w.p.map((t, i) => `<p class="b"${i === 0 ? ' style="font-weight:600"' : ""}>${t}</p>`).join("")}<a class="l" href="${w.link[1]}" target="_blank" rel="noopener">${w.link[0]} →</a></div><img src="${w.img}" alt="${w.title}" loading="lazy"></div>`).join(""))}

<div class="wrap pin"><div class="pcol">
${sec("04", "Contributions", "What I contributed", "Across the whole year", `
<div class="body"><p>Contributed to mobile and in-car UX across multiple vehicle platforms, taking ownership of key features from design through implementation. Collaborated with Product, Engineering, and Localization teams to refine user experiences, maintain design consistency, support development, and resolve UX challenges.</p></div>
<p class="sub" style="margin-top:40px">AI Workflows</p>
<div class="body"><p>At Lucid Motors, I use AI-powered workflows combining Figma, Claude, and MCP to turn design ideas into interactive prototypes faster. This helps me explore concepts, refine interactions, and collaborate more efficiently with engineering teams.</p></div>`, "", "inner")}

${sec("05", "Collaboration", "Working across teams", "Engineering, Product, Localization and stakeholders", `
<div class="body"><p>Most of my work happens next to other teams. With Engineering I clarify design intent during implementation and certification. With the product manager I refine Navigation. With the localization team I check regional behavior against the approved designs.</p>
<p>Stakeholders stay current because I review the work with them at every step.</p></div>`, "", "inner")}
</div><aside class="pside"><img src="/f/lucid/team.webp" alt="Me with the Lucid design team at the showroom" loading="lazy"></aside></div>

${sec("06", "Photos", "Lucid in pictures", "", `<div class="photos">${photos.map(([s, c]) => `<figure><img src="${s}" alt="${c || "Lucid"}" loading="lazy">${c ? `<figcaption>${c}</figcaption>` : ""}</figure>`).join("")}</div>`)}

${sec("07", "Walkthrough", "Software 3.6 walkthrough", "", `<div class="video"><iframe src="https://www.youtube.com/embed/MsUjp7sQyLI?iv_load_policy=3&rel=0&modestbranding=1&playsinline=1" title="Lucid Gravity software 3.6 walkthrough" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`)}
</main>

<section class="others"><p class="lab">Other projects</p><div class="strip">${others.map(([n, h, i]) => `<a href="${h}"><img src="${i}" alt="${n}" loading="lazy"><span>${n}</span></a>`).join("")}</div></section>
<footer><p class="cr">Designed by <a href="/about">Akshay Bhatnagar</a> &nbsp;·&nbsp; ©MyPortfolio</p><a class="in" href="https://www.linkedin.com/in/akshay-bhatnagar03/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" role="img" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>Linkedin</a></footer>
<a class="top-btn" id="up" href="#" aria-label="Back to top">↑</a>
<script>
(function(){var h=document.documentElement,nav=document.getElementById("nav"),p=document.getElementById("prog"),up=document.getElementById("up");
function s(){var y=scrollY,m=h.scrollHeight-innerHeight;p.style.width=(m>0?y/m*100:0)+"%";nav.classList.toggle("solid",y>8||nav.classList.contains("open"));up.classList.toggle("on",y>600)}
addEventListener("scroll",s,{passive:true});s();
var tgb=document.getElementById("tg"),SUN='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FF9F0A" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.6" fill="#FF9F0A" stroke="none"></circle><path d="M12 1.5v2.2M12 20.3v2.2M1.5 12h2.2M20.3 12h2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"></path></svg>',MOON='<svg width="14" height="14" viewBox="0 0 24 24" fill="#0A84FF" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
function rt(d){tgb.setAttribute("aria-checked",d);tgb.style.background=d?"rgb(10, 132, 255)":"rgb(233, 233, 234)";var sp=tgb.firstElementChild;sp.style.insetInlineStart=d?"20px":"2px";sp.innerHTML=d?MOON:SUN}
rt(h.classList.contains("dark"));
tgb.onclick=function(){var d=h.classList.toggle("dark");rt(d);try{localStorage.setItem("ab-theme",d?"dark":"light")}catch(e){}};
document.getElementById("bg").onclick=function(){nav.classList.toggle("open");s()};
nav.querySelectorAll(".links a").forEach(function(a){a.onclick=function(){nav.classList.remove("open")}});
up.onclick=function(e){e.preventDefault();scrollTo({top:0})};
})();
(function(){var h=document.querySelector(".hero .hbg");if(!h||matchMedia("(prefers-reduced-motion:reduce)").matches)return;var box=h.parentNode,cur=1,tgt=1,raf=0;function calc(){var H=box.offsetHeight,p=Math.min(1,Math.max(0,scrollY/H));tgt=1-.22*p;if(!raf)raf=requestAnimationFrame(step)}function step(){cur+=(tgt-cur)*.18;if(Math.abs(tgt-cur)<.0005)cur=tgt;h.style.transform="scale("+cur.toFixed(4)+")";raf=cur===tgt?0:requestAnimationFrame(step)}addEventListener("scroll",calc,{passive:true});addEventListener("resize",calc);calc()})();
(function(){if(!/[?&]edit\\b/.test(location.search))return;
var SEL="h1,.tag,.hgrid p,.hgrid dd,.nda,h2,.sub,.body p,.zt .t2,.zt p.b,.row b,.row p,figcaption";
var els=[].slice.call(document.querySelectorAll(SEL)),orig=els.map(function(e){return e.innerText.trim()}),KEY="lucid-edits-v1";
var saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
document.body.classList.add("editing");
els.forEach(function(e,i){e.classList.add("ed");e.setAttribute("contenteditable","plaintext-only");if(saved[i]!=null){e.innerText=saved[i]}
 e.addEventListener("input",function(){saved[i]=e.innerText.trim();e.classList.toggle("changed",saved[i]!==orig[i]);try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(x){}upd()});
 e.addEventListener("keydown",function(ev){if(ev.key==="Enter"&&!ev.shiftKey&&e.tagName!=="P"){ev.preventDefault()}});
 e.classList.toggle("changed",saved[i]!=null&&saved[i]!==orig[i])});
document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest("a");if(a&&!a.closest(".edbar")&&a.closest("main"))ev.preventDefault()},true);
var bar=document.createElement("div");bar.className="edbar";bar.innerHTML='<span id="edn"></span><button id="edc">Copy changes</button><button class="g" id="edr">Reset</button>';document.body.appendChild(bar);
function changes(){var o=[];els.forEach(function(e,i){var t=e.innerText.trim();if(t!==orig[i])o.push("BEFORE: "+orig[i]+"\\nAFTER: "+t)});return o}
function upd(){document.getElementById("edn").textContent="Editing: "+changes().length+" changed"}
upd();
document.getElementById("edc").onclick=function(){var c=changes();var txt=c.length?c.join("\\n\\n"):"No changes";(navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){document.getElementById("edn").textContent="Copied "+c.length+" change(s). Paste them to Claude."},function(){prompt("Copy this:",txt)})};
document.getElementById("edr").onclick=function(){if(confirm("Discard all edits?")){localStorage.removeItem(KEY);location.reload()}};
})();
</script>
</body></html>`;
fs.writeFileSync("public/lucid-motors.html", html);
console.log("lucid-motors.html written", (html.length / 1024) | 0, "KB");
