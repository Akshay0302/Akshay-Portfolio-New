/* About: awards shelf. Staggered reveal, count-up, cursor spotlight + tilt, tap/click confetti. */
(function () {
  var tiles = [].slice.call(document.querySelectorAll(".aw"));
  if (!tiles.length) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      setTimeout(function () { el.classList.add("in"); }, (+el.getAttribute("data-i") || 0) * 90);
    });
  }, { threshold: .15 }) : null;
  tiles.forEach(function (t, i) { t.setAttribute("data-i", i % 4); if (io) io.observe(t); else t.classList.add("in"); });

  var num = document.querySelector("[data-count]");
  if (num && io && !reduce) {
    var n = +num.getAttribute("data-count"), done = false;
    num.textContent = "0";
    new IntersectionObserver(function (es, o) {
      if (!es[0].isIntersecting || done) return; done = true; o.disconnect();
      var t0 = performance.now();
      (function tick(t) { var p = Math.min(1, (t - t0) / 900); num.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); })(t0);
    }, { threshold: 1 }).observe(num);
  }

  if (fine && !reduce) tiles.forEach(function (t) {
    t.addEventListener("pointermove", function (e) {
      var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.style.setProperty("--mx", x * 100 + "%"); t.style.setProperty("--my", y * 100 + "%");
      t.classList.add("tilt");
      t.style.transform = "perspective(900px) rotateX(" + ((.5 - y) * 6).toFixed(2) + "deg) rotateY(" + ((x - .5) * 8).toFixed(2) + "deg) translateY(-4px)";
    });
    t.addEventListener("pointerleave", function () { t.classList.remove("tilt"); t.style.transform = ""; });
  });

  function burst(t, x, y) {
    if (reduce || !t.animate) return;
    var c = getComputedStyle(t).getPropertyValue("--c").trim() || "#1c8aff";
    var cols = [c, "#ffd166", "#ffffff", c];
    for (var i = 0; i < 16; i++) {
      var b = document.createElement("i"); b.className = "aw__bit"; b.style.background = cols[i % cols.length];
      b.style.left = x + "px"; b.style.top = y + "px"; t.appendChild(b);
      var a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 70;
      b.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
                 { transform: "translate(" + (Math.cos(a) * d - 4) + "px," + (Math.sin(a) * d + 24) + "px) scale(.3)", opacity: 0 }],
                { duration: 700 + Math.random() * 300, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = (function (n) { return function () { n.remove(); }; })(b);
    }
  }
  tiles.forEach(function (t) {
    t.addEventListener("click", function (e) { var r = t.getBoundingClientRect(); burst(t, e.clientX - r.left, e.clientY - r.top); });
    t.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); var r = t.getBoundingClientRect(); burst(t, r.width / 2, r.height / 2); } });
  });
})();
