/* ============================================================
   Muhammad Adil K — Portfolio interactions
   Loader · Custom cursor · Scroll reveal · Scrollspy ·
   Magnetic buttons · Counters · Mobile menu · Smooth scroll
   ============================================================ */
(function () {
  "use strict";
  const doc = document;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none)").matches;

  /* ----------  Loader  ---------- */
  const loader = doc.querySelector(".loader");
  const bar = doc.querySelector(".loader__bar i");
  const pctEl = doc.querySelector(".loader__pct");
  let pct = 0;
  function runLoader() {
    if (!loader) return document.body.classList.add("loaded");
    const tick = () => {
      pct += Math.max(1, Math.round((100 - pct) * 0.12));
      if (pct >= 100) pct = 100;
      if (bar) bar.style.transform = `scaleX(${pct / 100})`;
      if (pctEl) pctEl.textContent = String(pct).padStart(3, "0") + " %";
      if (pct < 100) {
        setTimeout(tick, 90);
      } else {
        setTimeout(() => {
          loader.classList.add("done");
          doc.body.classList.add("loaded");
          startHero();
        }, 350);
      }
    };
    if (reduceMotion) { loader.classList.add("done"); doc.body.classList.add("loaded"); startHero(); return; }
    setTimeout(tick, 300);
  }

  /* ----------  Hero entrance  ---------- */
  function startHero() {
    doc.querySelectorAll("[data-hero]").forEach((el, i) => {
      setTimeout(() => el.classList.add("in"), 120 * i);
    });
  }

  /* ----------  Custom cursor  ---------- */
  function initCursor() {
    if (isTouch) return;
    const dot = doc.querySelector(".cursor-dot");
    const ring = doc.querySelector(".cursor-ring");
    if (!dot || !ring) return;
    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
    }, { passive: true });
    const loop = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    loop();
    const hoverSel = "a, button, .btn, .icon-btn, .skill-card, .proj-card, .chip, .stat, .contact__row";
    doc.querySelectorAll(hoverSel).forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("hover"));
      el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
    });
    window.addEventListener("mousedown", () => ring.classList.add("click"));
    window.addEventListener("mouseup", () => ring.classList.remove("click"));
  }

  /* ----------  Nav: scrolled state + scrollspy  ---------- */
  const nav = doc.querySelector(".nav");
  const toTop = doc.querySelector(".to-top");
  function onScroll() {
    const y = window.scrollY;
    if (nav) nav.classList.toggle("scrolled", y > 40);
    if (toTop) toTop.classList.toggle("show", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scrollspy
  const navLinks = Array.from(doc.querySelectorAll(".nav__links a[href^='#']"));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const id = e.target.getAttribute("id");
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  doc.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

  /* ----------  Scroll reveal + text reveal  ---------- */
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    doc.querySelectorAll(".reveal, .tr").forEach((el) => {
      if (reduceMotion) { el.classList.add("in"); return; }
      io.observe(el);
    });
  }

  /* ----------  Counters  ---------- */
  function initCounters() {
    const nums = doc.querySelectorAll("[data-count]");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        if (reduceMotion) { el.textContent = target + suffix; io.unobserve(el); return; }
        let cur = 0; const dur = 1400; const t0 = performance.now();
        const step = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.6 });
    nums.forEach((n) => io.observe(n));
  }

  /* ----------  Magnetic buttons  ---------- */
  function initMagnetic() {
    if (isTouch || reduceMotion) return;
    doc.querySelectorAll("[data-magnetic]").forEach((el) => {
      const strength = 0.28;
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = "translate(0,0)"; });
    });
  }

  /* ----------  Project spotlight (pointer-follow glow)  ---------- */
  function initSpotlight() {
    if (isTouch) return;
    doc.querySelectorAll(".proj-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  /* ----------  Hero parallax on bg word  ---------- */
  function initParallax() {
    if (isTouch || reduceMotion) return;
    const word = doc.querySelector(".hero__bgword");
    if (!word) return;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      word.style.transform = `translate(-50%, calc(-50% + ${y * 0.18}px))`;
    }, { passive: true });
  }

  /* ----------  Mobile menu  ---------- */
  function initMenu() {
    const burger = doc.querySelector(".burger");
    const menu = doc.querySelector(".mobile-menu");
    if (!burger || !menu) return;
    const toggle = (open) => {
      const willOpen = open ?? !menu.classList.contains("open");
      menu.classList.toggle("open", willOpen);
      burger.classList.toggle("open", willOpen);
      burger.setAttribute("aria-expanded", String(willOpen));
      doc.body.style.overflow = willOpen ? "hidden" : "";
    };
    burger.addEventListener("click", () => toggle());
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle(false)));
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
  }

  /* ----------  Smooth anchor scroll  ---------- */
  function initAnchors() {
    doc.querySelectorAll("a[href^='#']").forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        if (id === "#" || id.length < 2) return;
        const target = doc.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
  }

  /* ----------  Year  ---------- */
  function initYear() {
    const y = doc.querySelector("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ----------  Init  ---------- */
  doc.addEventListener("DOMContentLoaded", () => {
    runLoader();
    initCursor();
    initReveal();
    initCounters();
    initMagnetic();
    initSpotlight();
    initParallax();
    initMenu();
    initAnchors();
    initYear();
  });
})();
