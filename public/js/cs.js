/* Case studies: videos play only while on screen; image carousels */
(function () {
  var vids = [].slice.call(document.querySelectorAll("video[data-src]"));
  var io = vids.length && "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting && v.offsetParent !== null) {
        if (v._hold) return;
        if (!v.getAttribute("src")) v.src = v.getAttribute("data-src");
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else if (v.getAttribute("src")) v.pause();
    });
  }, {rootMargin: "300px 0px"}) : null;
  vids.forEach(function (v) { if (io) io.observe(v); else { v.src = v.getAttribute("data-src"); v.play(); } });

  /* hero video controls (Aegis): pause / play and mute / unmute */
  var ICON = {
    pause: '<rect x="3" y="2" width="3.5" height="12" rx="1"></rect><rect x="9.5" y="2" width="3.5" height="12" rx="1"></rect>',
    play: '<path d="M4.5 2.6v10.8a.6.6 0 0 0 .9.5l8.6-5.4a.6.6 0 0 0 0-1L5.4 2.1a.6.6 0 0 0-.9.5z"></path>',
    off: '<path d="M3 7h3l4-3.2v10.4L6 11H3z" fill="#fff"></path><path d="M12.5 6.5l4 5M16.5 6.5l-4 5"></path>',
    on: '<path d="M3 7h3l4-3.2v10.4L6 11H3z" fill="#fff"></path><path d="M12.5 6.5a3.6 3.6 0 0 1 0 5M14.6 4.5a6.4 6.4 0 0 1 0 9"></path>'
  };
  vids.forEach(function (v) {
    var box = v.parentElement && v.parentElement.parentElement;
    if (!box) return;
    var bs = [].slice.call(box.querySelectorAll(":scope > div > button")).filter(function (b) { return !b.hasAttribute("data-car-prev") && !b.hasAttribute("data-car-next") && !b.hasAttribute("data-car-dot"); });
    if (bs.length < 2) return;
    var pb = bs[0], mb = bs[1];
    function setIcon(b, key) { var s = b.querySelector("svg"); if (s) s.innerHTML = ICON[key]; }
    function paintP() { var paused = !!v._hold; setIcon(pb, paused ? "play" : "pause"); pb.setAttribute("aria-label", paused ? "Play video" : "Pause video"); }
    function paintM() { setIcon(mb, v.muted ? "off" : "on"); mb.setAttribute("aria-label", v.muted ? "Unmute video" : "Mute video"); }
    pb.type = mb.type = "button";
    pb.addEventListener("click", function () {
      v._hold = !v._hold;
      if (v._hold) v.pause(); else { if (!v.getAttribute("src")) v.src = v.getAttribute("data-src"); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      paintP();
    });
    mb.addEventListener("click", function () { v.muted = !v.muted; paintM(); });
    paintP(); paintM();
  });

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
    cur = tgt;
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

/* BVAM hero: tap a bag to show it, and the bags rotate on their own */
(function () {
  var roots = [].slice.call(document.querySelectorAll("main > .cs-v")).slice(0, 3);
  roots.forEach(function (root) {
    var row = [].slice.call(root.querySelectorAll("div")).filter(function (d) {
      return d.children.length === 4 && /Ghost Octane/.test(d.textContent) && [].every.call(d.children, function (c) { return c.querySelector("img"); });
    })[0];
    if (!row) return;
    var imgs = root.querySelectorAll("img"), hero = imgs[0];
    root.querySelectorAll("div:empty").forEach(function (e) { e.style.pointerEvents = "none"; });
    root.querySelectorAll("a[href='']").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); }); });
    var items = [].slice.call(row.children).map(function (it) {
      var im = it.querySelector("img"), lab = it.querySelector("p"), wrap = lab.parentElement.parentElement, card = wrap.parentElement;
      var shades = [].slice.call(card.children).filter(function (c) { return !c.children.length; });
      return { it: it, im: im, lab: wrap, card: card, shades: shades, h0: parseFloat(getComputedStyle(card).height) };
    });
    var hOn = items[0].h0, hOff = items[1].h0, cur = 0, timer = 0;
    items.forEach(function (o, i) {
      o.it.style.cursor = "pointer"; o.it.style.transition = "flex-grow .35s ease, opacity .35s ease";
      o.card.style.transition = "height .35s ease"; o.lab.style.transition = "opacity .3s ease";
      o.it.setAttribute("role", "button"); o.it.setAttribute("tabindex", "0");
      o.it.setAttribute("aria-label", o.lab.textContent.trim());
      o.it.addEventListener("click", function () { show(i, true); });
      o.it.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(i, true); } });
    });
    function paint() {
      items.forEach(function (o, i) {
        var on = i === cur;
        o.it.style.flex = (on ? 140 : 99) + " 1 0px"; o.it.style.opacity = on ? "1" : ".7";
        o.card.style.height = (on ? hOn : hOff) + "px"; o.lab.style.opacity = on ? "1" : "0";
        o.shades.forEach(function (s) { if (/rgba?\(0, 0, 0/.test(getComputedStyle(s).backgroundColor)) s.style.opacity = on ? "0" : ""; });
      });
    }
    function show(i, byUser) {
      cur = i; paint();
      var o = items[i];
      hero.style.transition = "opacity .25s ease"; hero.style.opacity = ".15";
      var n = new Image(); n.onload = n.onerror = function () {
        hero.removeAttribute("loading"); hero.removeAttribute("srcset");
        hero.src = o.im.currentSrc || o.im.src; hero.style.objectPosition = getComputedStyle(o.im).objectPosition;
        hero.alt = o.im.alt; hero.style.opacity = "1";
      };
      n.src = o.im.currentSrc || o.im.src;
      clearInterval(timer); timer = setInterval(function () { show((cur + 1) % items.length); }, byUser ? 7000 : 4500);
    }
    paint();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(function () { show((cur + 1) % items.length); }, 4500);
  });
})();
