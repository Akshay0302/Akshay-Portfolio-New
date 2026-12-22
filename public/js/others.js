/* Other projects strip: card hover, fade-in, looping previews, composite screens, drag to scroll */
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var strip = document.querySelector(".op__strip");
  if (!strip) return;
  var cards = $$(".card", strip);

  function layScreen(m) {
    var ph = m.querySelector(".screen__photo");
    var w = m.clientWidth, h = m.clientHeight, l = 6109 / 4266, p = Math.max(w, h * l), mh = p / l;
    ph.style.cssText = "left:" + (w - p) * .5 + "px;top:" + (h - mh) + "px;width:" + p + "px;height:" + mh + "px";
  }
  function lay() { $$(".screen", strip).forEach(layScreen); }
  lay(); addEventListener("resize", lay); addEventListener("load", lay);

  cards.forEach(function (c) {
    c.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") c.classList.add("hot"); });
    c.addEventListener("pointerleave", function () { c.classList.remove("hot"); });
    c.addEventListener("focus", function () { c.classList.add("hot"); });
    c.addEventListener("blur", function () { c.classList.remove("hot"); });
  });

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var c = e.target;
      c.style.animationDelay = (cards.indexOf(c) % 4 * .06) + "s";
      c.classList.add("in");
    });
  }, { rootMargin: "0px 400px 300px 0px" });
  cards.forEach(function (c) { io.observe(c); });

  $$(".card__video", strip).forEach(function (v) {
    v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
    var visible = false, play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    new IntersectionObserver(function (es) { es.forEach(function (e) { visible = e.isIntersecting; if (visible) play(); else v.pause(); }); }).observe(v);
    ["playing", "canplay", "loadeddata"].forEach(function (n) { v.addEventListener(n, function () { v.classList.add("on"); }); });
    v.addEventListener("ended", function () { v.currentTime = 0; play(); });
  });

  /* mouse drag to scroll (touch and trackpads already scroll natively) */
  var down = false, sx = 0, sl = 0, moved = false;
  strip.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = strip.scrollLeft; });
  addEventListener("pointermove", function (e) {
    if (!down) return;
    var dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 5) { moved = true; strip.classList.add("drag"); }
    if (moved) strip.scrollLeft = sl - dx;
  });
  addEventListener("pointerup", function () { down = false; setTimeout(function () { strip.classList.remove("drag"); }, 0); });
  strip.addEventListener("click", function (e) { if (moved) { e.preventDefault(); moved = false; } }, true);
})();
