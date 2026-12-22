/* Home gallery: pinned horizontal scroll (desktop), stacked list (tablet/phone), hover cards,
   looping videos and the dotted background. Plain JavaScript, no dependencies. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var gal = $(".gallery"), stage = $(".stage"), head = $(".head"), track = $(".track"), dots = $(".dots");
  if (!gal) return;
  var mains = $$(".track > .card--big"), grid = $(".others__grid"), others = $$(".card", grid), cards = mains.concat(others);
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var S = { N: 1440, P: 900, nav: 70, textH: 230, R: false, I: false, U: 0, ie: 0, trackW: 0, stageH: 0, outerH: 0, cur: 0, hot: -1, dotsH: 900 };

  function setVars(o) { for (var k in o) root.style.setProperty(k, o[k]); }
  function px(n) { return n + "px"; }

  /* ---------- layout maths ---------- */
  function layout() {
    var N = root.clientWidth || innerWidth, P = innerHeight, I = N < 700, R = N < 1024;
    S.N = N; S.P = P; S.I = I; S.R = R;
    var top = gal.getBoundingClientRect().top + scrollY;
    S.nav = Math.min(120, Math.max(0, Math.round(top))) || 70;
    S.textH = head ? Math.round(head.getBoundingClientRect().height) : 230;
    if (R) return layoutStacked();
    var F = S.nav, z = Math.max(420, P - F), B = 5, re = Math.round(N * .089);
    var V = Math.max(Math.round(P * .232) - F, S.textH + 48) - 16;
    var H = Math.round(P * .51), U = Math.round(H * 1.5), ie = Math.round(U * 1.15);
    var W = Math.round((H - B) / 2), G = Math.round(W * 1.5), ae = G * 4 + B * 3;
    var K = re + U * 4 + B * 4 + ae + Math.round(N * .089);
    var q = Math.min(z, V + H + 16 + 18 + 28), J = Math.max(q, K - N + q);
    S.U = U; S.ie = ie; S.trackW = K; S.stageH = q; S.outerH = J; S.dotsH = z;
    setVars({ "--nav": px(F), "--stage-h": px(q), "--outer-h": px(J), "--track-top": px(V), "--pad-l": px(re), "--o-w": px(G), "--o-h": px(W), "--grid-w": px(ae) });
    mains.forEach(function (c, i) { c.style.width = px(S.hot === i ? ie : U); $(".card__media", c).style.height = px(H); });
    others.forEach(function (c) { c.style.width = px(G); $(".card__media", c).style.height = px(W); });
    finish();
  }
  function layoutStacked() {
    var N = S.N, I = S.I, e = I ? 16 : 32, n = N - e * 2, r = Math.round(n * .66);
    var ow = Math.round(I ? N * .64 : N * .42), oh = Math.round(ow / 1.5);
    mains.forEach(function (c) { c.style.width = ""; $(".card__media", c).style.height = px(r); });
    others.forEach(function (c) { c.style.width = px(ow); $(".card__media", c).style.height = px(oh); });
    S.dotsH = Math.round(gal.getBoundingClientRect().height);
    track.style.transform = "";
    finish();
  }
  function finish() {
    $$(".screen").forEach(layScreen);
    sizeDots();
  }
  function layScreen(m) {
    var w = m.clientWidth, h = m.clientHeight, l = 6109 / 4266, p = Math.max(w, h * l), mh = p / l, ph = $(".screen__photo", m);
    ph.style.cssText = "left:" + (w - p) * .5 + "px;top:" + (h - mh) + "px;width:" + p + "px;height:" + mh + "px";
  }

  /* ---------- scroll-driven track (desktop) ---------- */
  function tick() {
    if (!S.R) {
      var r = gal.getBoundingClientRect(), o = Math.max(1, S.outerH - S.stageH), s = S.nav - r.top;
      var c = Math.min(1, Math.max(0, s / o)) * Math.max(0, S.trackW - S.N);
      S.cur += (c - S.cur) * .14;
      if (Math.abs(c - S.cur) < .05) S.cur = c;
      track.style.transform = "translate3d(" + -S.cur + "px,0,0)";
    }
    requestAnimationFrame(tick);
  }
  addEventListener("wheel", function (e) {
    if (!S.R && Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.preventDefault();
  }, { passive: false, capture: true });
  addEventListener("scroll", function () { if (scrollX !== 0) scrollTo(0, scrollY); }, { passive: true });

  /* ---------- hover cards (desktop only) ---------- */
  function hot(i, card) {
    if (S.R) return;
    S.hot = i;
    cards.forEach(function (c) { c.classList.toggle("hot", c === card); });
    mains.forEach(function (c, k) {
      var w = k === i ? S.ie : S.U;
      c.style.width = px(w);
      if (k === i) $(".card__over-in", c).style.width = px(w);
    });
    $$(".screen").forEach(function (m) { setTimeout(function () { layScreen(m); }, 0); });
  }
  cards.forEach(function (c, idx) {
    var mi = mains.indexOf(c);
    c.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "touch" || S.R) return;
      if (mi >= 0) hot(mi, c); else { S.hot = -1; cards.forEach(function (x) { x.classList.toggle("hot", x === c); }); }
    });
    c.addEventListener("pointerleave", function () { if (!S.R) hot(-1, null); });
    c.addEventListener("focus", function () { if (mi >= 0) hot(mi, c); });
    c.addEventListener("blur", function () { hot(-1, null); });
  });
  /* keep the active card's width animating screen composites */
  mains.forEach(function (c) { c.addEventListener("transitionend", function () { $$(".screen", c).forEach(layScreen); }); });

  /* ---------- fade cards in once their images are ready ---------- */
  cards.forEach(function (c, idx) {
    var isOther = others.indexOf(c) >= 0, k = isOther ? others.indexOf(c) + 4 : mains.indexOf(c);
    var show = function () { c.style.animationDelay = (.55 + k * .08) + "s"; c.classList.add("in"); };
    var pending = $$("img", c).filter(function (i) { return !i.complete; });
    if (!pending.length) return show();
    var left = pending.length, done = false;
    var fin = function () { if (!done) { done = true; show(); } };
    pending.forEach(function (i) {
      var f = function () { if (--left <= 0) fin(); };
      i.addEventListener("load", f, { once: true });
      i.addEventListener("error", f, { once: true });
    });
    setTimeout(fin, 3000);
  });

  /* ---------- looping muted videos ---------- */
  $$(".card__video").forEach(function (v) {
    v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
    try { v.currentTime = .05; } catch (e) {}
    var visible = true, play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { visible = e.isIntersecting; e.isIntersecting ? play() : v.pause(); }); });
    io.observe(v);
    ["playing", "canplay", "loadeddata"].forEach(function (n) { v.addEventListener(n, function () { v.classList.add("on"); }); });
    v.addEventListener("pause", function () { if (visible) play(); });
    v.addEventListener("ended", function () { v.currentTime = 0; play(); });
    v.addEventListener("stalled", function () { if (visible) play(); });
    setInterval(function () { if (visible && v.paused) play(); }, 1500);
    addEventListener("touchstart", play, { once: true, passive: true });
    play();
  });

  /* ---------- dotted background that pushes away from the cursor ---------- */
  var dctx = dots && dots.getContext("2d"), pts = [], mouse = { x: -9999, y: -9999 }, raf = 0;
  function sizeDots() {
    if (!dctx) return;
    var w = S.N, h = S.R ? S.dotsH : S.dotsH, d = Math.min(devicePixelRatio || 1, 2);
    dots.width = w * d; dots.height = h * d; dots.style.width = px(w); dots.style.height = px(h);
    dctx.setTransform(d, 0, 0, d, 0, 0);
    var cols = Math.ceil(w / 22) + 1, rows = Math.ceil(h / 22) + 1, ox = (w - (cols - 1) * 22) / 2, oy = (h - (rows - 1) * 22) / 2;
    pts = [];
    for (var a = 0; a < cols; a++) for (var b = 0; b < rows; b++) pts.push({ x: ox + a * 22, y: oy + b * 22, ox: ox + a * 22, oy: oy + b * 22, vx: 0, vy: 0 });
    cancelAnimationFrame(raf);
    if (reduce) return paintDots(false);
    raf = requestAnimationFrame(loop);
  }
  function paintDots(step) {
    dctx.clearRect(0, 0, dots.width, dots.height);
    dctx.fillStyle = "rgba(128,128,128,0.22)";
    for (var i = 0; i < pts.length; i++) {
      var e = pts[i];
      if (step) {
        var dx = e.x - mouse.x, dy = e.y - mouse.y, q = dx * dx + dy * dy;
        if (q < 14400 && q > .01) { var m = Math.sqrt(q), f = (1 - m / 120) * 6; e.vx += dx / m * f; e.vy += dy / m * f; }
        e.vx += (e.ox - e.x) * .06; e.vy += (e.oy - e.y) * .06; e.vx *= .82; e.vy *= .82; e.x += e.vx; e.y += e.vy;
      }
      dctx.beginPath(); dctx.arc(e.x, e.y, 1.1, 0, Math.PI * 2); dctx.fill();
    }
  }
  function loop() { paintDots(true); raf = requestAnimationFrame(loop); }
  addEventListener("mousemove", function (e) {
    var r = (S.R ? gal : stage).getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  root.addEventListener("mouseleave", function () { mouse.x = mouse.y = -9999; });

  /* ---------- go ---------- */
  var queued = 0;
  function relayout() { cancelAnimationFrame(queued); queued = requestAnimationFrame(layout); }
  addEventListener("resize", relayout);
  layout();
  setTimeout(layout, 400);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  if (window.ResizeObserver) new ResizeObserver(function () { if (S.R && Math.abs(gal.getBoundingClientRect().height - S.dotsH) > 1) { S.dotsH = Math.round(gal.getBoundingClientRect().height); sizeDots(); } }).observe(gal);
  requestAnimationFrame(tick);
})();
