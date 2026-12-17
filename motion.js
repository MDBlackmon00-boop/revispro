/* Deterministic hero timeline. Seeded bar heights only — no Math.random.
   Landings use expo.out or power2.out. Exits use power2.in.
   ?beat=missed|text|call|booked holds a frame for review.
   Reduced motion never reaches this timeline. */
(function () {
  var root = document.documentElement;
  if (root.classList.contains("reduce") || !window.gsap) return;

  var gsap = window.gsap;
  var params = new URLSearchParams(location.search);
  var beat = params.get("beat");

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var rand = mulberry32(20261217);
  var bars = document.querySelectorAll(".wave span");
  var heights = [];
  Array.prototype.forEach.call(bars, function () {
    heights.push(0.26 + rand() * 0.74);
  });

  var path = document.getElementById("hero-signal-path");
  var pathLen = path ? path.getTotalLength() : 0;
  if (path && pathLen) {
    gsap.set(path, { strokeDasharray: pathLen, strokeDashoffset: pathLen });
  }

  gsap.set(".layer-missed", { autoAlpha: 1, y: 0 });
  gsap.set(".layer-text", { autoAlpha: 0, y: 72 });
  gsap.set(".layer-call", { autoAlpha: 0, x: 64, y: 0 });
  gsap.set(".layer-booked", { autoAlpha: 0 });
  gsap.set(".booked-card", { y: 130 });
  gsap.set(bars, { scaleY: 0.14, transformOrigin: "50% 100%" });
  gsap.set("#hero-camera", { scale: 1, x: 0, y: 0, transformOrigin: "50% 28%" });

  var tl = gsap.timeline({ paused: true, repeat: -1 });

  tl.addLabel("missed", 0.4);
  tl.to("#hero-camera", { scale: 1.045, duration: 1.25, ease: "power2.inOut" }, 0.15);
  tl.to(".hero-signal", { x: 22, duration: 1.25, ease: "power1.inOut" }, 0.15);
  tl.to(".hero-orb", { x: -28, y: 18, duration: 1.4, ease: "power1.inOut" }, 0.15);
  if (path && pathLen) {
    tl.to(path, { strokeDashoffset: 0, duration: 1.35, ease: "power2.out" }, 0.1);
  }

  tl.to(".layer-missed", { y: -36, autoAlpha: 0, duration: 0.38, ease: "power2.in" }, 1.2);
  tl.to(".layer-text", { y: 0, autoAlpha: 1, duration: 0.78, ease: "expo.out" }, 1.32);
  tl.addLabel("text", 2.15);
  tl.to("#hero-camera", { x: -16, duration: 1.15, ease: "power2.inOut" }, 1.85);
  tl.to(".hero-signal", { x: -12, duration: 1.2, ease: "power1.inOut" }, 1.9);
  tl.to(".hero-orb", { x: 20, y: -10, duration: 1.2, ease: "power1.inOut" }, 1.9);

  tl.to(".layer-text", { y: -48, autoAlpha: 0, duration: 0.34, ease: "power2.in" }, 3.05);
  tl.to(".layer-call", { x: 0, autoAlpha: 1, duration: 0.66, ease: "expo.out" }, 3.16);
  tl.to("#hero-camera", { scale: 1.04, x: 0, duration: 1.05, ease: "power2.inOut" }, 3.2);
  tl.addLabel("call", 3.95);

  tl.to(".layer-call", { y: -40, autoAlpha: 0, duration: 0.34, ease: "power2.in" }, 4.85);
  tl.to(".layer-booked", { autoAlpha: 1, duration: 0.3, ease: "power2.out" }, 4.95);
  tl.to(bars, {
    scaleY: function (i) { return heights[i]; },
    duration: 0.55,
    stagger: 0.03,
    ease: "power2.out"
  }, 5.0);
  tl.to(".wave-block", { y: -86, duration: 0.7, ease: "power2.inOut" }, 6.05);
  tl.to(".booked-card", { y: 0, duration: 0.72, ease: "expo.out" }, 6.12);
  tl.to("#hero-camera", { scale: 1.02, duration: 0.8, ease: "expo.out" }, 6.15);
  tl.to(bars, {
    scaleY: function (i) { return heights[i] * 0.78; },
    duration: 0.9,
    yoyo: true,
    repeat: 1,
    ease: "sine.inOut",
    stagger: { each: 0.02, from: "center" }
  }, 6.7);
  tl.addLabel("booked", 7.15);

  tl.to(".layer-booked", { y: -24, autoAlpha: 0, duration: 0.34, ease: "power2.in" }, 8.55);
  tl.to("#hero-camera", { scale: 1.06, duration: 0.32, ease: "power2.in" }, 8.55);
  if (path && pathLen) {
    tl.to(path, { strokeDashoffset: pathLen, duration: 0.32, ease: "power2.in" }, 8.55);
  }
  tl.set(".layer-missed", { y: 16, autoAlpha: 0 }, 8.9);
  tl.set(".layer-text", { y: 72, autoAlpha: 0 }, 8.9);
  tl.set(".layer-call", { x: 64, y: 0, autoAlpha: 0 }, 8.9);
  tl.set(".layer-booked", { y: 0, autoAlpha: 0 }, 8.9);
  tl.set(".booked-card", { y: 130 }, 8.9);
  tl.set(".wave-block", { y: 0 }, 8.9);
  tl.set(bars, { scaleY: 0.14 }, 8.9);
  tl.set(".hero-signal", { x: 0 }, 8.9);
  tl.set(".hero-orb", { x: 0, y: 0 }, 8.9);
  tl.to(".layer-missed", { y: 0, autoAlpha: 1, duration: 0.5, ease: "expo.out" }, 8.92);
  tl.to("#hero-camera", { scale: 1, x: 0, y: 0, duration: 0.5, ease: "expo.out" }, 8.92);

  var holds = { missed: "missed", text: "text", call: "call", booked: "booked" };
  if (params.get("review") === "1") {
    window.__heroTimeline = tl;
    tl.pause(0);
  } else if (beat && holds[beat]) {
    tl.seek(holds[beat]);
    tl.pause();
  } else {
    var hero = document.querySelector(".hero");
    var playing = false;
    function setPlay(on) {
      if (on && !playing) { playing = true; tl.play(); }
      if (!on && playing) { playing = false; tl.pause(); }
    }
    if (hero && "IntersectionObserver" in window) {
      var watch = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) { setPlay(entry.isIntersecting); });
      }, { threshold: 0.25 });
      watch.observe(hero);
    } else {
      tl.play();
    }
  }

  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
    var steps = gsap.utils.toArray(".flow-step");
    steps.forEach(function (step) {
      var big = step.querySelector(".flow-big");
      var label = step.querySelector(".flow-label");
      gsap.set([big, label], { y: 36 });
      gsap.timeline({
        scrollTrigger: {
          trigger: step,
          start: "top 82%",
          toggleActions: "play none none reverse"
        }
      })
        .to(big, { y: 0, duration: 0.9, ease: "expo.out" })
        .to(label, { y: 0, duration: 0.75, ease: "power2.out" }, 0.14);
    });

    var fill = document.querySelector(".rail-fill");
    var node = document.querySelector(".rail-node");
    var rail = document.querySelector(".rail");
    if (node) gsap.set(node, { xPercent: -50, y: 0 });
    window.ScrollTrigger.create({
      trigger: "#how",
      start: "top 72%",
      end: "bottom 70%",
      onUpdate: function (self) {
        var p = gsap.parseEase("power2.out")(self.progress);
        var drawn = Math.max(0.06, p);
        if (fill) gsap.set(fill, { scaleY: drawn });
        if (node && rail) gsap.set(node, { xPercent: -50, y: drawn * Math.max(0, rail.offsetHeight - 14) });
      }
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { window.ScrollTrigger.refresh(); });
    }
  }
})();
