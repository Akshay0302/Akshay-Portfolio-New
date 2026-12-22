/* Case studies: videos play only while on screen; image carousels */
(function () {
  var vids = [].slice.call(document.querySelectorAll("video[data-src]"));
  var io = vids.length && "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting && v.offsetParent !== null) {
        if (!v.getAttribute("src")) v.src = v.getAttribute("data-src");
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else if (v.getAttribute("src")) v.pause();
    });
  }, {rootMargin: "300px 0px"}) : null;
  vids.forEach(function (v) { if (io) io.observe(v); else { v.src = v.getAttribute("data-src"); v.play(); } });

  [].slice.call(document.querySelectorAll("[data-car]")).forEach(function (car) {
    var track = car.querySelector("[data-car-track]");
    if (!track) return;
    var n = track.children.length, i = 0;
    var prev = car.querySelector("[data-car-prev]"), next = car.querySelector("[data-car-next]");
    var dots = [].slice.call(car.querySelectorAll("[data-car-dot]"));
    var gap = function () { return parseFloat(getComputedStyle(track).columnGap) || 0; };
    var show = function (k, instant) {
      i = (k + n) % n;
      var s0 = track.children[0], w = (s0.firstElementChild && getComputedStyle(s0).display === "contents" ? s0.firstElementChild : s0).getBoundingClientRect().width;
      track.style.transition = instant ? "none" : "transform .5s cubic-bezier(.44,0,.56,1)";
      track.style.transform = "translateX(" + (-i * (w + gap())) + "px)";
      dots.forEach(function (d, j) { var b = d.firstElementChild; if (b) b.style.opacity = j === i ? "1" : ".5"; });
    };
    if (prev) prev.addEventListener("click", function () { show(i - 1); });
    if (next) next.addEventListener("click", function () { show(i + 1); });
    dots.forEach(function (d, j) { d.addEventListener("click", function () { show(j); }); });
    var x0 = null;
    car.addEventListener("pointerdown", function (e) { if (e.target.closest("button")) return; x0 = e.clientX; });
    window.addEventListener("pointerup", function (e) { if (x0 === null) return; var dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); });
    window.addEventListener("resize", function () { show(i, true); });
    track.style.willChange = "transform";
    show(0, true);
  });
})();

/* hero scene: scales down as you scroll past it (case studies that open with a full-screen hero) */
(function () {
  if (!document.body.classList.contains("hero") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var heroes = [].slice.call(document.querySelectorAll("main > .cs-v")).slice(0, 3);
  var cur = 1, tgt = 1, raf = 0;
  function box() { for (var i = 0; i < heroes.length; i++) if (getComputedStyle(heroes[i]).display !== "none") return heroes[i]; return null; }
  function step() {
    cur += (tgt - cur) * .18;
    if (Math.abs(tgt - cur) < .0005) cur = tgt;
    heroes.forEach(function (h) { h.style.transformOrigin = "50% 0"; h.style.scale = cur === 1 ? "" : cur.toFixed(4); /* "scale" property: the page fade-up animation owns "transform" */ });
    raf = cur === tgt ? 0 : requestAnimationFrame(step);
  }
  function calc() {
    var b = box(); if (!b) return;
    var H = b.offsetHeight || innerHeight, p = Math.min(1, Math.max(0, scrollY / H));
    tgt = 1 - .22 * p;
    if (!raf) raf = requestAnimationFrame(step);
  }
  addEventListener("scroll", calc, { passive: true });
  addEventListener("resize", calc);
  calc();
})();

/* before / after comparison sliders: drag (or tap) to reveal */
(function () {
  var clips = [].slice.call(document.querySelectorAll(".cs-v div")).filter(function (d) {
    return d.firstElementChild && d.firstElementChild.tagName === "IMG" && getComputedStyle(d).clipPath.indexOf("inset(") === 0;
  });
  clips.forEach(function (clip) {
    var root = clip.parentElement, handle = root.lastElementChild, dragging = false;
    root.setAttribute("data-ba", "");
    function set(x) {
      var r = root.getBoundingClientRect(), p = Math.min(100, Math.max(0, (x - r.left) / r.width * 100));
      clip.style.clipPath = "inset(0px 0px 0px " + p + "%)";
      if (handle && handle !== clip) handle.style.left = p + "%";
    }
    root.addEventListener("pointerdown", function (e) { dragging = true; try { root.setPointerCapture(e.pointerId); } catch (_) {} set(e.clientX); });
    root.addEventListener("pointermove", function (e) { if (dragging) set(e.clientX); });
    root.addEventListener("pointerup", function () { dragging = false; });
    root.addEventListener("pointercancel", function () { dragging = false; });
    root.addEventListener("dragstart", function (e) { e.preventDefault(); });
  });
})();

/* floating "Back to top": show after the first 300px of scrolling */
(function () {
  var t = document.querySelector(".totop");
  if (!t) return;
  function upd() { t.classList.toggle("on", scrollY > 300); }
  addEventListener("scroll", upd, { passive: true });
  upd();
})();
