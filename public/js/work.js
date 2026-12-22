/* Work page: card hover, fade-in once images are ready, looping videos, composite screens */
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cards = $$(".work .card");

  function layScreen(m) {
    var ph = m.querySelector(".screen__photo");
    var w = m.clientWidth, h = m.clientHeight, l = 6109 / 4266, p = Math.max(w, h * l), mh = p / l;
    ph.style.cssText = "left:" + (w - p) * .5 + "px;top:" + (h - mh) + "px;width:" + p + "px;height:" + mh + "px";
  }
  /* whole-pixel columns, like the original layout */
  var grid = document.querySelector(".work__grid");
  function sizeGrid() {
    var N = innerWidth, z = N < 700 ? 2 : N < 1024 ? 3 : 4, g = N < 700 ? 20 : N < 1024 ? 28 : 32;
    var col = Math.floor((grid.clientWidth - g * (z - 1)) / z);
    grid.style.setProperty("--col", col + "px");
    grid.style.setProperty("--mh", Math.round(col / 1.5) + "px");
  }
  function layAll() { sizeGrid(); $$(".screen").forEach(layScreen); }
  layAll();
  addEventListener("resize", layAll);
  addEventListener("load", layAll);

  cards.forEach(function (c) {
    c.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") c.classList.add("hot"); });
    c.addEventListener("pointerleave", function () { c.classList.remove("hot"); });
    c.addEventListener("focus", function () { c.classList.add("hot"); });
    c.addEventListener("blur", function () { c.classList.remove("hot"); });
  });

  cards.forEach(function (c, k) {
    var show = function () { c.style.animationDelay = (.2 + k * .06) + "s"; c.classList.add("in"); };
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

  $$(".card__video").forEach(function (v) {
    v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
    var visible = true, play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    new IntersectionObserver(function (es) { es.forEach(function (e) { visible = e.isIntersecting; e.isIntersecting ? play() : v.pause(); }); }).observe(v);
    ["playing", "canplay", "loadeddata"].forEach(function (n) { v.addEventListener(n, function () { v.classList.add("on"); }); });
    v.addEventListener("pause", function () { if (visible) play(); });
    v.addEventListener("ended", function () { v.currentTime = 0; play(); });
    setInterval(function () { if (visible && v.paused) play(); }, 1500);
    addEventListener("touchstart", play, { once: true, passive: true });
    play();
  });
})();
