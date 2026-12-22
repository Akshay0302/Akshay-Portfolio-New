/* Shared behaviour: theme toggle, navigation (scroll glass + phone drawer). No dependencies. */
(function () {
  var root = document.documentElement;
  var KEY = "ab-theme";

  function setTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem(KEY, t); } catch (e) {}
    var b = document.querySelector(".toggle");
    if (b) b.setAttribute("aria-checked", t === "dark");
  }

  var toggle = document.querySelector(".toggle");
  if (toggle) {
    toggle.setAttribute("aria-checked", root.getAttribute("data-theme") === "dark");
    toggle.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* animated logo: show the still first, swap in the animation once it has downloaded */
  var logo = document.querySelector(".nav__logo img[data-anim]");
  if (logo && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var loadAnim = function () {
      var im = new Image();
      im.onload = function () { logo.src = im.src; };
      im.src = logo.getAttribute("data-anim");
    };
    if (document.readyState === "complete") loadAnim(); else addEventListener("load", loadAnim);
  }

  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var burger = nav.querySelector(".burger");
    if (burger) {
      var setOpen = function (open) {
        nav.classList.toggle("is-open", open);
        burger.setAttribute("aria-expanded", open);
      };
      burger.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
      nav.querySelectorAll(".drawer a").forEach(function (a) {
        a.addEventListener("click", function () { setOpen(false); });
      });
      /* tap anywhere outside the open drawer (or press Esc) closes it; the tap does not also hit what is underneath */
      document.addEventListener("click", function (e) {
        if (!nav.classList.contains("is-open") || nav.contains(e.target)) return;
        e.preventDefault(); e.stopPropagation(); setOpen(false);
      }, true);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
      window.addEventListener("resize", function () { if (window.innerWidth >= 810) setOpen(false); });
    }
  }

  /* ---------- reading progress line (sub pages) + back to top ---------- */
  var bar = document.querySelector(".progress i");
  if (bar) {
    var mainEl = document.querySelector("main");
    var setBar = function () {
      var end = mainEl.offsetTop + mainEl.offsetHeight - innerHeight;
      var p = end > 0 ? Math.min(1, Math.max(0, scrollY / end)) : 1;
      bar.style.transform = "scaleX(" + p + ")";
    };
    addEventListener("scroll", setBar, { passive: true });
    addEventListener("resize", setBar);
    setBar();
  }
  var toTop = document.querySelector(".totop");
  if (toTop) {
    var showTop = function () { toTop.classList.toggle("on", window.scrollY > 300); };
    window.addEventListener("scroll", showTop, { passive: true });
    showTop();
  }
  if (toTop) toTop.addEventListener("click", function (e) {
    e.preventDefault();
    scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });

  /* ---------- cursor pill: types a greeting on Home, and the project name over big cards ---------- */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) (function () {
    var MSG = "Hey there \uD83D\uDC4B";
    var NAMES = {
      "lucid-motors": "Lucid", "car-servicing": "Park+", "bmw-case-study": "BMW", "aegis": "Aegis",
      "airglide": "AirGlide", "realsense-xr": "RealSense", "360-delivery": "360 Delivery",
      "travel-website-redesign": "Travel", "backpack-website-design": "BVAM",
      "park+-app-homepage": "Park+", "park%2b-app-homepage": "Park+", "festive-theme-ui": "Park+", "ez-brush": "Concept"
    };
    var wrap = document.createElement("div");
    wrap.setAttribute("aria-hidden", "true");
    wrap.style.cssText = "position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;will-change:transform";
    var pill = document.createElement("div");
    pill.style.cssText = "background:#1C8AFF;color:#fff;font:500 15px/1 'DM Sans',system-ui,sans-serif;padding:10px 16px;border-radius:4px 18px 18px 18px;box-shadow:0 8px 24px rgba(0,0,0,.18);white-space:pre;min-width:28px;opacity:0;transform:scale(.85);transform-origin:top left;transition:opacity .25s ease,transform .25s cubic-bezier(.3,.7,.4,1)";
    var label = document.createTextNode("");
    var caret = document.createElement("span");
    caret.style.cssText = "display:inline-block;width:1.5px;height:15px;background:#fff;margin-left:2px;vertical-align:-2px;animation:abCaret 1s steps(1) infinite";
    var kf = document.createElement("style");
    kf.textContent = "@keyframes abCaret{0%,49%{opacity:1}50%,100%{opacity:0}}";
    pill.appendChild(label); pill.appendChild(caret); pill.appendChild(kf); wrap.appendChild(pill);
    document.body.appendChild(wrap);

    var timers = [], current = "", first = true, greeting = false;
    var target = { x: -100, y: -100 }, pos = { x: -100, y: -100 }, scrolled = false;
    function show(on) { pill.style.opacity = on ? "1" : "0"; pill.style.transform = on ? "scale(1)" : "scale(.85)"; }
    function nameAt(el) {
      var a = el && el.closest && el.closest("a");
      if (!a || !a.getAttribute("href")) return "";
      var r = a.getBoundingClientRect();
      if (r.width < 100 || r.height < 70) return "";
      var k = (a.getAttribute("href") || "").split("#")[0].split("?")[0].replace(/^\.?\/?/, "").replace(/\/+$/, "").toLowerCase().split("/").pop() || "";
      return NAMES[k] || "";
    }
    function type(text, delay, step) {
      if (text === current) return;
      current = text;
      timers.forEach(clearTimeout); timers = [];
      if (!text) { show(false); return; }
      label.nodeValue = ""; show(true);
      var chars = Array.from(text);
      chars.forEach(function (c, i) {
        timers.push(setTimeout(function () { label.nodeValue = chars.slice(0, i + 1).join(""); }, delay + i * step));
      });
    }
    addEventListener("mousemove", function (e) {
      if (first) {
        var p = location.pathname.replace(/\/+$/, "");
        first = false;
        if (p === "" || p === "/index") {
          pos.x = e.clientX; pos.y = e.clientY; greeting = true;
          type(MSG, 250, 85);
          timers.push(setTimeout(function () { if (greeting) { greeting = false; current = ""; show(false); } }, 250 + Array.from(MSG).length * 85 + 2600));
        }
      }
      if (pos.x < 0) { pos.x = e.clientX; pos.y = e.clientY; }
      target.x = e.clientX; target.y = e.clientY;
      var n = nameAt(e.target);
      if (n) { greeting = false; type(n, 120, 55); } else if (!greeting) type("", 0, 0);
    });
    var onScroll = function () { scrolled = true; };
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    document.documentElement.addEventListener("mouseleave", function () {
      if (greeting) { greeting = false; first = true; }
      type("", 0, 0);
    });
    (function frame() {
      if (scrolled) {
        scrolled = false;
        if (target.x >= 0 && !greeting) type(nameAt(document.elementFromPoint(target.x, target.y)), 120, 55);
      }
      pos.x += (target.x - pos.x) * 0.2; pos.y += (target.y - pos.y) * 0.2;
      wrap.style.transform = "translate(" + (pos.x + 16) + "px," + (pos.y + 20) + "px)";
      requestAnimationFrame(frame);
    })();
  })();
})();

/* retry an image once or twice if it fails to load (flaky connection), instead of leaving a black box */
document.addEventListener("error", function (e) {
  var i = e.target;
  if (!i || i.tagName !== "IMG") return;
  var n = +(i.getAttribute("data-retry") || 0);
  if (n >= 2) return;
  i.setAttribute("data-retry", n + 1);
  setTimeout(function () {
    var u = i.currentSrc || i.src;
    if (!u) return;
    i.removeAttribute("srcset");
    i.src = u + (u.indexOf("?") > -1 ? "&" : "?") + "r=" + (n + 1);
  }, 600 * (n + 1));
}, true);
