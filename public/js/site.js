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
      window.addEventListener("resize", function () { if (window.innerWidth >= 810) setOpen(false); });
    }
  }
})();
