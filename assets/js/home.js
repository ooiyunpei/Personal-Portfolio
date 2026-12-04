/**
 * Ooi Yun Pei — Portfolio Home Choreographies (assets/js/home.js)
 * 1. Hero portrait subtle mouse depth
 * 2. Introduction pinned scroll-scrubbed word-by-word black fill
 * 3. How Can I Help You: messy pile -> aligned grid + rising heading -> slightly tidier chaos on exit
 * 4. Beyond the Visuals: smooth White -> Black -> White theme morph + off-screen right giant heading slide
 * 5. Interactive project category filter tabs
 * 6. Full-width edge-to-edge "OOI YUN PEI" + avatar auto-fit + Back to top
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (t) => {
    const x = clamp(t, 0, 1);
    return x * x * (3 - 2 * x);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

  /* ========================================================================
     1. Subtle Hero Portrait Mouse Depth
     ======================================================================== */
  const heroSection = document.getElementById("hero");
  const heroPortrait = document.getElementById("heroPortrait");

  if (!prefersReducedMotion && heroSection && heroPortrait) {
    heroSection.addEventListener(
      "mousemove",
      (e) => {
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        heroPortrait.style.transform = `translate3d(${(nx * -12).toFixed(1)}px, ${(ny * -6).toFixed(1)}px, 0)`;
      },
      { passive: true }
    );

    heroSection.addEventListener("mouseleave", () => {
      heroPortrait.style.transform = "translate3d(0, 0, 0)";
    });
  }

  /* ========================================================================
     2. Prepare Introduction Word Spans (Accessible)
     ======================================================================== */
  const aboutTrack = document.getElementById("aboutTrack");
  const aboutStatement = document.getElementById("aboutStatement");
  let aboutWords = [];

  if (aboutStatement && !prefersReducedMotion) {
    const rawText = aboutStatement.textContent.replace(/\s+/g, " ").trim();
    aboutStatement.setAttribute("aria-label", rawText);
    const tokens = rawText.split(" ");
    aboutStatement.innerHTML = tokens
      .map((word) => `<span class="about-word" aria-hidden="true">${word}</span>`)
      .join(" ");
    aboutWords = Array.from(aboutStatement.querySelectorAll(".about-word"));
  }

  /* ========================================================================
     3. Prepare "HOW CAN I HELP YOU?" Messy <-> Neat <-> Tidier Chaos Config
     ======================================================================== */
  const servicesTrack = document.getElementById("servicesTrack");
  const servicesHeading = document.getElementById("services-heading");
  const serviceCards = Array.from(document.querySelectorAll(".service-card"));

  // Desktop 4-col initial scatter (clumped near center with heavy tilt)
  const desktopChaos = [
    { tx: 108, ty: 26, rot: -17, scale: 0.93, z: 3 },
    { tx: 34, ty: -30, rot: 13, scale: 0.96, z: 5 },
    { tx: -36, ty: 34, rot: -11, scale: 0.95, z: 4 },
    { tx: -110, ty: -20, rot: 18, scale: 0.92, z: 2 }
  ];

  // Tablet/Mobile 2x2 scatter
  const mobileChaos = [
    { tx: 36, ty: 32, rot: -14, scale: 0.93, z: 3 },
    { tx: -36, ty: 26, rot: 12, scale: 0.95, z: 5 },
    { tx: 34, ty: -28, rot: -10, scale: 0.94, z: 4 },
    { tx: -34, ty: -32, rot: 15, scale: 0.92, z: 2 }
  ];

  // Exit chaos ratio: returns to chaos, but noticeably a little tidier than the initial mess
  const EXIT_CHAOS_FACTOR = 0.66;

  /* ========================================================================
     4. Beyond the Visuals & Closing CTA References
     ======================================================================== */
  const projectsSection = document.getElementById("projects");
  const projectsHeading = document.getElementById("projects-heading");
  const ctaSection = document.getElementById("connect");
  const rootStyle = document.documentElement.style;

  /* ========================================================================
     Master Scroll Choreography Loop (60fps rAF-throttled)
     ======================================================================== */
  let scrollTicking = false;

  const updateScrollAnimations = () => {
    scrollTicking = false;
    if (prefersReducedMotion) return;

    const vh = window.innerHeight || 1;
    const isCompactServices = window.innerWidth <= 820;

    /* --- A. Introduction Pinned Word Fill --- */
    if (aboutTrack && aboutWords.length) {
      const rect = aboutTrack.getBoundingClientRect();
      const scrollable = Math.max(1, aboutTrack.offsetHeight - vh);
      // Fill completes at 88% of sticky scroll so user sees full black statement before unpinning
      const rawProgress = (-rect.top / scrollable) / 0.88;
      const fillProgress = clamp(rawProgress, 0, 1);

      const total = aboutWords.length;
      const feather = 2.6; // Smooth multi-word ink front
      const cursorPos = fillProgress * (total + feather);

      for (let i = 0; i < total; i++) {
        const wFactor = clamp((cursorPos - i) / feather, 0, 1);
        // Interpolate from muted gray rgb(168,168,168) -> ink black rgb(11,11,11)
        const channel = Math.round(lerp(168, 11, wFactor));
        aboutWords[i].style.color = `rgb(${channel}, ${channel}, ${channel})`;
      }
    }

    /* --- B. HOW CAN I HELP YOU? Card & Heading Choreography --- */
    if (servicesTrack && serviceCards.length) {
      const rect = servicesTrack.getBoundingClientRect();
      const scrollable = Math.max(1, servicesTrack.offsetHeight - vh);
      const p = clamp(-rect.top / scrollable, 0, 1);

      // Card chaos amount:
      // p: 0.00 -> 0.40 : 1.00 (initial wild chaos) -> 0.00 (perfectly aligned)
      // p: 0.40 -> 0.68 : 0.00 (stays neatly aligned)
      // p: 0.68 -> 1.00 : 0.00 -> 0.66 (returns to chaos, slightly tidier than initial)
      let chaosAmount = 1;
      if (p <= 0.4) {
        chaosAmount = 1 - easeOutCubic(p / 0.4);
      } else if (p <= 0.68) {
        chaosAmount = 0;
      } else {
        const exitT = smoothstep((p - 0.68) / 0.32);
        chaosAmount = exitT * EXIT_CHAOS_FACTOR;
      }

      const presets = isCompactServices ? mobileChaos : desktopChaos;

      serviceCards.forEach((card, idx) => {
        const cfg = presets[idx % presets.length];
        const tx = (cfg.tx * chaosAmount).toFixed(2);
        const ty = (cfg.ty * chaosAmount).toFixed(2);
        const rot = (cfg.rot * chaosAmount).toFixed(2);
        const sc = lerp(1, cfg.scale, chaosAmount).toFixed(3);

        card.style.zIndex = chaosAmount > 0.04 ? String(cfg.z) : "2";
        card.style.transform = `translate3d(${tx}%, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`;
      });

      // Heading rises UP from physically behind the cards (z-index 1 < cards z-index 2)
      if (servicesHeading) {
        let riseT = 0;
        let headOpacity = 0;

        if (p < 0.16) {
          riseT = 0;
          headOpacity = 0;
        } else if (p <= 0.48) {
          riseT = easeOutCubic((p - 0.16) / 0.32);
          // Becomes opaque early while still tucked behind the solid cards so you see it emerge!
          headOpacity = clamp((p - 0.16) / 0.09, 0, 1);
        } else if (p <= 0.7) {
          riseT = 1;
          headOpacity = 1;
        } else {
          // Gently settles slightly as cards return to chaos on exit
          const settleT = smoothstep((p - 0.7) / 0.3);
          riseT = 1 - settleT * 0.28;
          headOpacity = 1 - settleT * 0.35;
        }

        const headY = lerp(165, 0, riseT).toFixed(1);
        const headScale = lerp(0.9, 1, riseT).toFixed(3);
        servicesHeading.style.opacity = headOpacity.toFixed(3);
        servicesHeading.style.transform = `translate3d(0, ${headY}px, 0) scale(${headScale})`;
      }
    }

    /* --- C. Beyond the Visuals: Giant Right-Slide Title + Dark/Light Morph --- */
    if (projectsSection && ctaSection) {
      const projRect = projectsSection.getBoundingClientRect();
      const ctaRect = ctaSection.getBoundingClientRect();

      // 1) Giant heading slides from off-screen right (+78vw) -> center (0vw)
      if (projectsHeading) {
        const slideRaw = (vh * 0.96 - projRect.top) / (vh * 0.68);
        const slideT = easeOutCubic(clamp(slideRaw, 0, 1));
        const offsetVw = lerp(78, 0, slideT).toFixed(2);
        projectsHeading.style.transform = `translate3d(${offsetVw}vw, 0, 0)`;
      }

      // 2) Continuous background & foreground color interpolation:
      // White (#FFFFFF) -> Black (#0B0B0B) entering Beyond the Visuals
      // Black (#0B0B0B) -> White (#FFFFFF) entering Great Things Begin Together
      const enterDark = smoothstep((vh * 0.78 - projRect.top) / (vh * 0.46));
      const exitDark = smoothstep((vh * 0.78 - ctaRect.top) / (vh * 0.46));
      const darkFactor = clamp(enterDark * (1 - exitDark), 0, 1);

      const bgCh = Math.round(lerp(255, 11, darkFactor));
      const fgCh = Math.round(lerp(11, 255, darkFactor));
      const softCh = Math.round(lerp(38, 212, darkFactor));
      const cardCh = Math.round(lerp(217, 34, darkFactor));
      const pillBorderCh = Math.round(lerp(118, 195, darkFactor));

      rootStyle.setProperty("--theme-bg", `rgb(${bgCh}, ${bgCh}, ${bgCh})`);
      rootStyle.setProperty("--theme-fg", `rgb(${fgCh}, ${fgCh}, ${fgCh})`);
      rootStyle.setProperty("--theme-fg-soft", `rgb(${softCh}, ${softCh}, ${softCh})`);
      rootStyle.setProperty("--theme-card-bg", `rgb(${cardCh}, ${cardCh}, ${cardCh})`);
      rootStyle.setProperty(
        "--theme-card-border",
        `rgba(255, 255, 255, ${(darkFactor * 0.13).toFixed(3)})`
      );
      rootStyle.setProperty(
        "--theme-pill-border",
        `rgba(${pillBorderCh}, ${pillBorderCh}, ${pillBorderCh}, 0.75)`
      );

      document.body.classList.toggle("is-dark-section", darkFactor > 0.5);
    }
  };

  const requestScrollTick = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollAnimations);
    }
  };

  window.addEventListener("scroll", requestScrollTick, { passive: true });
  window.addEventListener("resize", requestScrollTick, { passive: true });
  updateScrollAnimations();

  /* ========================================================================
     5. Beyond the Visuals — Interactive Category Filter Tabs
     ======================================================================== */
  const filterButtons = Array.from(document.querySelectorAll(".filter-pill[data-filter]"));
  const projectCards = Array.from(document.querySelectorAll(".project-card[data-category]"));

  if (filterButtons.length && projectCards.length) {
    const applyFilter = (filterKey) => {
      filterButtons.forEach((btn) => {
        const active = btn.dataset.filter === filterKey;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
        btn.setAttribute("tabindex", active ? "0" : "-1");
      });

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const match = filterKey === "all" || categories.includes(filterKey);
        card.classList.toggle("is-hidden", !match);
      });
    };

    filterButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const dir = e.key === "ArrowRight" ? 1 : -1;
          const next = filterButtons[(idx + dir + filterButtons.length) % filterButtons.length];
          next.focus();
          applyFilter(next.dataset.filter);
        }
      });
    });
  }

  /* ========================================================================
     6. Full-Width Footer Lockup Auto-Fit ("OOI YUN PEI" + Avatar Circle)
     ======================================================================== */
  const footerBrand = document.getElementById("footerBrand");
  const footerWordmark = document.getElementById("footerWordmark");

  const fitFooterBrand = () => {
    if (!footerBrand || !footerWordmark) return;
    const containerWidth = footerBrand.clientWidth;
    if (containerWidth <= 0) return;

    // Measure natural width of [wordmark + 0.14em gap + 0.92em avatar] at a 100px reference
    const refPx = 100;
    footerBrand.style.fontSize = `${refPx}px`;
    const wordWidth = footerWordmark.getBoundingClientRect().width;
    const extraEm = 0.14 + 0.92; // gap + circle avatar in em
    const totalAtRef = wordWidth + extraEm * refPx;

    if (totalAtRef > 0) {
      const fittedPx = Math.floor((containerWidth / totalAtRef) * refPx * 0.995);
      footerBrand.style.fontSize = `${Math.max(24, fittedPx)}px`;
    }
  };

  fitFooterBrand();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitFooterBrand);
  }
  window.addEventListener("resize", fitFooterBrand, { passive: true });

  /* ========================================================================
     7. Smooth Back-to-Top Button
     ======================================================================== */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
