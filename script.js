/* ══════════════════════════════════════════════
   POOJA PMT — PORTFOLIO v2 SCRIPT.JS
══════════════════════════════════════════════ */
(function () {
  "use strict";

  /* ── NAV SCROLL ── */
  const nav = document.getElementById("nav");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 30);

    // Active link
    let cur = "";
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) cur = s.id;
    });
    navLinks.forEach(l => {
      l.classList.toggle("active", l.getAttribute("href") === "#" + cur);
    });
  });

  /* ── HAMBURGER ── */
  const ham = document.getElementById("ham");
  const mobMenu = document.getElementById("mobMenu");

  ham.addEventListener("click", () => {
    const open = mobMenu.classList.toggle("open");
    const bars = ham.querySelectorAll("span");
    if (open) {
      bars[0].style.cssText = "transform:rotate(45deg) translate(5px,5px)";
      bars[1].style.opacity = "0";
      bars[2].style.cssText = "transform:rotate(-45deg) translate(5px,-5px)";
    } else {
      bars[0].style.cssText = bars[2].style.cssText = "";
      bars[1].style.opacity = "";
    }
  });

  mobMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobMenu.classList.remove("open");
      const bars = ham.querySelectorAll("span");
      bars[0].style.cssText = bars[2].style.cssText = "";
      bars[1].style.opacity = "";
    });
  });

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const t = document.querySelector(a.getAttribute("href"));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); }
    });
  });

  /* ── SCROLL REVEAL ── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = parseInt(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add("visible"), delay);
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

  /* ── COUNT-UP ANIMATION ── */
  function countUp(el) {
    const target  = parseFloat(el.dataset.to);
    const isFloat = el.dataset.float === "1";
    const dur = 1600;
    const start = performance.now();

    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = isFloat
        ? (ease * target).toFixed(1)
        : Math.floor(ease * target);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const statsObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll(".hs-n[data-to]").forEach(countUp);
      statsObs.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector(".hero-stats");
  if (heroStats) statsObs.observe(heroStats);

  /* ── FORM VALIDATION ── */
  const form  = document.getElementById("contactForm");
  const cfOk  = document.getElementById("cfOk");

  function setErr(id, errId, msg) {
    const el  = document.getElementById(id);
    const err = document.getElementById(errId);
    if (msg) { el.classList.add("err"); err.textContent = msg; return true; }
    el.classList.remove("err"); if (err) err.textContent = "";  return false;
  }

  ["cname","cemail","csubj","cmsg"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", () => {
      document.getElementById(id).classList.remove("err");
    });
  });

  form?.addEventListener("submit", e => {
    e.preventDefault();
    let bad = false;
    const name  = document.getElementById("cname").value.trim();
    const email = document.getElementById("cemail").value.trim();
    const subj  = document.getElementById("csubj").value.trim();
    const msg   = document.getElementById("cmsg").value.trim();

    if (setErr("cname",  "nameErr",  !name  ? "Please tell me your name."       : "")) bad = true;
    if (setErr("cemail", "emailErr", !email ? "Your email is required."          : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Looks like that email isn't valid." : "")) bad = true;
    if (setErr("csubj",  "subErr",   !subj  ? "What's this about?"               : "")) bad = true;
    if (setErr("cmsg",   "msgErr",   !msg   ? "Don't forget your message!"       : msg.length < 10 ? "A little more detail would be great!" : "")) bad = true;

    if (bad) return;

    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.textContent = "Sending…";

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = 'Send it over <span class="sarr">›</span>';
      form.reset();
      cfOk.classList.add("show");
      setTimeout(() => cfOk.classList.remove("show"), 5500);
    }, 1200);
  });

  /* ── SUBTLE CURSOR GLOW (desktop) ── */
  if (window.matchMedia("(hover:hover)").matches) {
    const glow = document.createElement("div");
    glow.style.cssText = `
      position:fixed;pointer-events:none;z-index:9999;
      width:260px;height:260px;border-radius:50%;
      background:radial-gradient(circle,rgba(0,255,136,0.05) 0%,transparent 70%);
      transform:translate(-50%,-50%);transition:opacity 0.3s;
    `;
    document.body.appendChild(glow);
    document.addEventListener("mousemove", e => {
      glow.style.left = e.clientX + "px";
      glow.style.top  = e.clientY + "px";
    });
  }

  console.log(
    "%c Pooja PMT · Portfolio %c Built with HTML + CSS + JS ",
    "background:#00ff88;color:#000;padding:4px 10px;border-radius:4px 0 0 4px;font-weight:700;",
    "background:#111;color:#666;padding:4px 10px;border-radius:0 4px 4px 0;"
  );
})();
