/**
 * Ooi Yun Pei — Portfolio V3 Engine (assets/v3/v3.js)
 * 1. Two-Finger Trackpad Interactive Pull + Threshold Elastic Bounce-Back / Snap-Forward
 *    (plus instant spring transitions for Mouse Wheel notches, Side Dots, Touch & Keyboard)
 * 2. 4-Dot Side Rail + Edge-Line Runner ("ABT", "EXP", "PRJ", "VLT") + "CONTACT" 5th target
 * 3. Custom Geometric Arrowhead Cursor
 * 4. Projects Hover Floating Pill + External Links
 * 5. Volunteering Strictly Alternating Loops (waits for piece-by-piece assembly first!)
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SLIDE_CODES = ["ABT", "EXP", "PRJ", "VLT"];
  const DOT_STEP_PX = 34; // 8px dot slot + 26px gap

  const track = document.getElementById("v3Track");
  const slides = Array.from(document.querySelectorAll(".v3-slide"));
  const dotButtons = Array.from(document.querySelectorAll(".side-dot-btn[data-slide]"));
  const jumpButtons = Array.from(document.querySelectorAll("[data-goto]"));
  const activeRunner = document.getElementById("sideActiveRunner");
  const activeRunnerCode = document.getElementById("sideActiveCode");
  const sideContactBtn = document.getElementById("sideContactBtn");
  const inertiaLayers = Array.from(document.querySelectorAll("[data-inertia]"));
  const projectPill = document.getElementById("v3ProjectPill");

  const totalSlides = slides.length; // 5 slides (0..3 = 4 dots, 4 = CONTACT)
  let activeIndex = -1; // -1 before initial boot so Slide 0 plays entrance on load
  let slideEnteredAt = performance.now();

  /* Helpers for Directional Assembly State */
  const setSlideAssembledInstant = (slide) => {
    if (!slide || slide.classList.contains("is-assembled")) return;
    slide.classList.add("is-no-anim", "is-assembled");
    void slide.offsetHeight;
    slide.classList.remove("is-no-anim");
  };

  const resetSlideBelowInstant = (slide) => {
    if (!slide || !slide.classList.contains("is-assembled")) return;
    slide.classList.add("is-no-anim");
    slide.classList.remove("is-assembled");
    void slide.offsetHeight;
    slide.classList.remove("is-no-anim");
  };

  const resetOffscreenSlidesBelow = (vh) => {
    if (isGesturePulling || activeIndex < 0) return;
    for (let idx = activeIndex + 1; idx < totalSlides; idx++) {
      // Once slide `idx` has moved completely below the bottom edge of the viewport, reset it silently
      if (idx * vh - currentY >= vh - 2) {
        resetSlideBelowInstant(slides[idx]);
      }
    }
  };

  /* ========================================================================
     1. Spring Physics + Interactive Trackpad Pull State
     ======================================================================== */
  let currentY = 0;
  let targetY = 0;
  let velocityY = 0;

  // Interactive trackpad pull offset relative to (activeIndex * vh)
  let isGesturePulling = false;
  let pullOffsetY = 0;

  let runnerY = 0;
  let targetRunnerY = 0;
  let runnerVel = 0;

  let physicsRaf = null;
  let lastFrameTime = 0;

  // Underdamped spring constants for Atypikal.co elastic bounce & overshoot
  const PAGE_STIFFNESS = 138;
  const PAGE_DAMPING = 15.2; // Damping ratio ~0.64 -> unmistakable silky spring bounce!

  // Tighter tracking stiffness while two fingers are actively pulling on trackpad
  const DRAG_STIFFNESS = 340;
  const DRAG_DAMPING = 34;

  const DOT_STIFFNESS = 205;
  const DOT_DAMPING = 18.5;

  const syncTargetPositions = () => {
    const vh = window.innerHeight || 1;
    const safeIdx = Math.max(0, activeIndex);
    const maxY = (totalSlides - 1) * vh;
    const rawTarget = safeIdx * vh + (isGesturePulling ? pullOffsetY : 0);
    targetY = Math.max(0, Math.min(maxY, rawTarget));
    // Runner clamps across dots 0..3; on Slide 4 (Contact) it glides down & fades cleanly
    targetRunnerY = Math.min(3.75, safeIdx) * DOT_STEP_PX;
  };

  const stepSpringPhysics = (now) => {
    if (!lastFrameTime) lastFrameTime = now;
    const dt = Math.min(0.032, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    const vh = window.innerHeight || 1;
    const maxY = (totalSlides - 1) * vh;

    syncTargetPositions();

    if (prefersReducedMotion) {
      currentY = targetY;
      velocityY = 0;
      runnerY = targetRunnerY;
      runnerVel = 0;
    } else {
      const kPage = isGesturePulling ? DRAG_STIFFNESS : PAGE_STIFFNESS;
      const cPage = isGesturePulling ? DRAG_DAMPING : PAGE_DAMPING;

      const subDt = dt * 0.5;
      for (let s = 0; s < 2; s++) {
        const forceY = -kPage * (currentY - targetY) - cPage * velocityY;
        velocityY += forceY * subDt;
        currentY += velocityY * subDt;

        // Hard lock at top of Slide 0 and bottom of Last Slide (Contact) so it never scrolls past or shows white gap
        if (currentY < 0) {
          currentY = 0;
          if (velocityY < 0) velocityY = 0;
        } else if (currentY > maxY) {
          currentY = maxY;
          if (velocityY > 0) velocityY = 0;
        }

        const forceDot = -DOT_STIFFNESS * (runnerY - targetRunnerY) - DOT_DAMPING * runnerVel;
        runnerVel += forceDot * subDt;
        runnerY += runnerVel * subDt;
      }
    }

    // Silently reset any slides that have exited completely off-screen below activeIndex
    resetOffscreenSlidesBelow(vh);

    if (track) {
      track.style.transform = `translate3d(0, ${(-currentY).toFixed(2)}px, 0)`;
    }

    if (activeRunner) {
      activeRunner.style.setProperty("--runner-y", `${runnerY.toFixed(2)}px`);
    }

    // Velocity-coupled parallax lag on floating collage props
    const normVel = Math.max(-85, Math.min(85, velocityY * 0.02));
    inertiaLayers.forEach((el) => {
      const factor = parseFloat(el.dataset.inertia || "1");
      const offset = (normVel * factor).toFixed(2);
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    });

    const pageSettled =
      !isGesturePulling &&
      Math.abs(currentY - targetY) < 0.25 &&
      Math.abs(velocityY) < 0.7;
    const dotSettled =
      Math.abs(runnerY - targetRunnerY) < 0.1 && Math.abs(runnerVel) < 0.4;

    if (!pageSettled || !dotSettled) {
      physicsRaf = requestAnimationFrame(stepSpringPhysics);
    } else {
      currentY = targetY;
      velocityY = 0;
      runnerY = targetRunnerY;
      runnerVel = 0;
      if (track) track.style.transform = `translate3d(0, ${-targetY}px, 0)`;
      if (activeRunner) activeRunner.style.setProperty("--runner-y", `${targetRunnerY}px`);
      inertiaLayers.forEach((el) => {
        el.style.transform = "translate3d(0, 0px, 0)";
      });
      resetOffscreenSlidesBelow(vh);
      physicsRaf = null;
      lastFrameTime = 0;
    }
  };

  const wakePhysics = () => {
    if (!physicsRaf) {
      lastFrameTime = 0;
      physicsRaf = requestAnimationFrame(stepSpringPhysics);
    }
  };

  /* ========================================================================
     2. Slide Activation (Directional Entrance Choreography)
        - Entering from BELOW (clamped > prevIndex, or initial boot): triggers fly-up + masked title reveal!
        - Returning to an UPPER section (clamped < prevIndex): NO fly-up triggered; upper section stays assembled
          and simply glides down from above, while lower sections reset once off-screen below!
     ======================================================================== */
  const activateSlide = (nextIdx, releaseImpulse = 0) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, nextIdx));
    const prevIndex = activeIndex;
    const changed = clamped !== prevIndex;
    activeIndex = clamped;
    isGesturePulling = false;
    pullOffsetY = 0;

    if (changed) {
      slideEnteredAt = performance.now();

      if (clamped > prevIndex) {
        // Moving DOWNWARD (section entering upward from below):
        // 1) Pre-assemble any skipped upper sections silently so they sit ready above
        for (let k = 0; k < clamped; k++) {
          setSlideAssembledInstant(slides[k]);
        }
        // 2) Ensure target section plays its fly-up assembly animation from bottom
        if (slides[clamped].classList.contains("is-assembled")) {
          resetSlideBelowInstant(slides[clamped]);
        }
        slides[clamped].classList.add("is-assembled");
      } else {
        // Moving UPWARD (pulling previous upper section down from above):
        // Do NOT trigger fly-up animation — guarantee upper sections are already assembled!
        for (let k = 0; k <= clamped; k++) {
          setSlideAssembledInstant(slides[k]);
        }
      }
    }

    slides.forEach((slide, idx) => {
      slide.classList.toggle("is-active", idx === activeIndex);
      slide.setAttribute("aria-hidden", String(idx !== activeIndex));
    });

    dotButtons.forEach((btn, idx) => {
      btn.setAttribute("aria-current", idx === activeIndex ? "step" : "false");
    });

    const isContact = activeIndex === totalSlides - 1;

    if (activeRunner) {
      activeRunner.classList.toggle("is-on-contact", isContact);
    }

    if (activeRunnerCode && !isContact) {
      activeRunnerCode.textContent = SLIDE_CODES[activeIndex] || "ABT";
    }

    if (sideContactBtn) {
      sideContactBtn.classList.toggle("is-active", isContact);
    }

    document.body.classList.toggle("is-dark-slide", isContact);

    if (changed && projectPill) {
      projectPill.classList.remove("is-visible");
    }

    syncTargetPositions();
    if (releaseImpulse !== 0 && !prefersReducedMotion) {
      velocityY += releaseImpulse;
    }
    wakePhysics();
  };

  /* ========================================================================
     3. Hybrid Wheel / Two-Finger Trackpad Interactive Pull & Elastic Snap
        - Discrete Mouse Wheel Notch -> immediate elastic spring to next/prev slide
        - Two-Finger Trackpad Gesture:
          * Pulls next/prev section live into view under your fingers!
          * If released BEFORE 26% of screen height -> SPRINGS BACK with elastic bounce!
          * If pulled PAST 26% (or past 40% mid-drag) -> SPRINGS TO NEXT/PREV SLIDE!
     ======================================================================== */
  const SNAP_COMMIT_RATIO = 0.25; // Must pull >= 25% of screen height to switch on release
  const LIVE_COMMIT_RATIO = 0.42; // Auto-commits mid-gesture once pulled past 42% of screen

  let gestureEndTimer = null;
  let lastWheelAt = 0;
  let prevAbsDy = 0;
  let coastingAfterCommit = false;
  let committedDir = 0;

  const finishTrackpadGesture = () => {
    clearTimeout(gestureEndTimer);
    gestureEndTimer = null;

    if (!isGesturePulling) return;

    const vh = window.innerHeight || 1;
    const pulledRatio = pullOffsetY / vh;

    isGesturePulling = false;

    if (pulledRatio >= SNAP_COMMIT_RATIO && activeIndex < totalSlides - 1) {
      // Pulled past threshold downward -> spring forward to next slide!
      activateSlide(activeIndex + 1, 220);
    } else if (pulledRatio <= -SNAP_COMMIT_RATIO && activeIndex > 0) {
      // Pulled past threshold upward -> spring back to previous slide!
      activateSlide(activeIndex - 1, -220);
    } else {
      // Pulled only a little bit -> SPRING BOUNCE BACK to current slide!
      const reboundImpulse = -pullOffsetY * 1.35;
      pullOffsetY = 0;
      syncTargetPositions();
      velocityY += reboundImpulse;
      wakePhysics();
    }
  };

  window.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const now = performance.now();
      const gapMs = now - lastWheelAt;
      lastWheelAt = now;

      const rawDy = e.deltaMode === 1 ? e.deltaY * 36 : e.deltaY;
      const absDy = Math.abs(rawDy);
      const vh = window.innerHeight || 1;

      // Detect if trailing trackpad inertia is still coasting after a committed slide switch
      if (coastingAfterCommit) {
        const sameDir = Math.sign(rawDy) === committedDir;
        const isDecaying = absDy <= prevAbsDy + 3 && gapMs < 85;
        prevAbsDy = absDy;
        if (sameDir && isDecaying) {
          return;
        }
        coastingAfterCommit = false;
      }

      // Detect Discrete Mouse Scroll Wheel vs Smooth Two-Finger Trackpad:
      // Mouse wheels emit line-mode (deltaMode === 1) or sudden large steps (>= 96px) after an idle gap
      const isDiscreteMouseWheel =
        !isGesturePulling &&
        (e.deltaMode === 1 || (gapMs > 140 && absDy >= 96));

      prevAbsDy = absDy;

      if (isDiscreteMouseWheel) {
        const dir = rawDy > 0 ? 1 : -1;
        const next = activeIndex + dir;
        if (next >= 0 && next < totalSlides) {
          coastingAfterCommit = true;
          committedDir = dir;
          activateSlide(next, dir * 260);
        }
        // Locked at top of first section & bottom of last section (no overscroll past Contact)
        return;
      }

      // Hard stop when already at top of Slide 0 scrolling up, or bottom of Last Slide scrolling down
      if (
        (activeIndex === 0 && pullOffsetY <= 0 && rawDy < 0) ||
        (activeIndex === totalSlides - 1 && pullOffsetY >= 0 && rawDy > 0)
      ) {
        pullOffsetY = 0;
        isGesturePulling = false;
        return;
      }

      // --- Two-Finger Trackpad Direct Pull Mode ---
      isGesturePulling = true;

      pullOffsetY += rawDy * 0.92;
      if (activeIndex === 0) {
        pullOffsetY = Math.max(0, pullOffsetY);
      } else if (activeIndex === totalSlides - 1) {
        pullOffsetY = Math.min(0, pullOffsetY);
      }
      pullOffsetY = Math.max(-vh * 0.55, Math.min(vh * 0.55, pullOffsetY));

      wakePhysics();

      // Auto-commit smoothly if user pulls past 42% of the viewport height
      if (Math.abs(pullOffsetY) >= vh * LIVE_COMMIT_RATIO) {
        const dir = pullOffsetY > 0 ? 1 : -1;
        clearTimeout(gestureEndTimer);
        gestureEndTimer = null;
        coastingAfterCommit = true;
        committedDir = dir;
        activateSlide(activeIndex + dir, dir * 240);
        return;
      }

      // Reset finger-lift / gesture-release detector
      clearTimeout(gestureEndTimer);
      gestureEndTimer = setTimeout(finishTrackpadGesture, 130);
    },
    { passive: false }
  );

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      activateSlide(activeIndex + 1, 240);
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      activateSlide(activeIndex - 1, -240);
    } else if (e.key === "Home") {
      e.preventDefault();
      activateSlide(0);
    } else if (e.key === "End") {
      e.preventDefault();
      activateSlide(totalSlides - 1);
    }
  });

  // Touch swipe (with real-time finger drag & threshold bounce-back too!)
  let touchStartY = 0;
  let touchActive = false;

  window.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
        touchActive = true;
        isGesturePulling = true;
        pullOffsetY = 0;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    (e) => {
      if (!touchActive || !e.touches || !e.touches.length) return;
      const dy = touchStartY - e.touches[0].clientY;
      let nextPull = dy * 0.88;
      if (activeIndex === 0) {
        nextPull = Math.max(0, nextPull);
      } else if (activeIndex === totalSlides - 1) {
        nextPull = Math.min(0, nextPull);
      }
      pullOffsetY = nextPull;
      wakePhysics();
    },
    { passive: true }
  );

  window.addEventListener(
    "touchend",
    () => {
      if (!touchActive) return;
      touchActive = false;
      finishTrackpadGesture();
    },
    { passive: true }
  );

  // Side Menu 4 Dots + "Yunpei" + "CONTACT" clicks
  dotButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.slide || "0", 10);
      const dir = Math.sign(idx - activeIndex);
      activateSlide(idx, dir * 180);
    });
  });

  jumpButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.goto || "0", 10);
      const dir = Math.sign(idx - activeIndex);
      activateSlide(idx, dir * 180);
    });
  });

  window.addEventListener(
    "resize",
    () => {
      isGesturePulling = false;
      pullOffsetY = 0;
      syncTargetPositions();
      currentY = targetY;
      wakePhysics();
    },
    { passive: true }
  );

  /* ========================================================================
     4. Custom Geometric Arrowhead Cursor
     ======================================================================== */
  const cursor = document.getElementById("v3Cursor");
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (cursor && hasFinePointer) {
    const hoverTargets = "a, button, [data-project], .exp-step-dot";

    window.addEventListener(
      "mousemove",
      (e) => {
        cursor.style.setProperty("--cx", `${e.clientX}px`);
        cursor.style.setProperty("--cy", `${e.clientY}px`);
        cursor.classList.add("is-visible");
      },
      { passive: true }
    );

    document.addEventListener(
      "mouseover",
      (e) => {
        const hit = e.target && e.target.closest && e.target.closest(hoverTargets);
        cursor.classList.toggle("is-hover", Boolean(hit));
      },
      { passive: true }
    );

    document.addEventListener("mousedown", () => cursor.classList.add("is-down"), { passive: true });
    document.addEventListener("mouseup", () => cursor.classList.remove("is-down"), { passive: true });
    document.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
  }

  /* ========================================================================
     5. Projects Section: Floating Project Name Pill on Hover
     ======================================================================== */
  const projectItems = Array.from(document.querySelectorAll("[data-project]"));

  if (projectPill && projectItems.length) {
    projectItems.forEach((item) => {
      const name = item.dataset.project || "";
      const pillColor = item.dataset.pillColor || "#3B55CE";

      item.addEventListener("mouseenter", (e) => {
        projectPill.textContent = name;
        projectPill.style.setProperty("--pill-color", pillColor);
        projectPill.style.setProperty("--px", `${e.clientX}px`);
        projectPill.style.setProperty("--py", `${e.clientY}px`);
        projectPill.classList.add("is-visible");
      });

      item.addEventListener(
        "mousemove",
        (e) => {
          projectPill.style.setProperty("--px", `${e.clientX}px`);
          projectPill.style.setProperty("--py", `${e.clientY}px`);
        },
        { passive: true }
      );

      item.addEventListener("mouseleave", () => {
        projectPill.classList.remove("is-visible");
      });

      if (item.tagName === "BUTTON") {
        item.addEventListener("click", () => {
          projectPill.textContent = `${name} • Deploying Soon`;
        });
      }
    });
  }

  /* ========================================================================
     6. Experiences Temp Horizontal Dot Stepper
     ======================================================================== */
  const expDots = Array.from(document.querySelectorAll(".exp-step-dot"));
  expDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      expDots.forEach((d) => d.classList.toggle("is-active", d === dot));
    });
  });

  /* ========================================================================
     7. Volunteering Section: Strictly Alternating Carousel Loops
        Waits until piece-by-piece fly-up assembly finishes (~2.2s after slide entry)
        before cycling Scout (Right->Left) and Tuition (Bottom->Top) one after another!
     ======================================================================== */
  const tuitionFrame = document.getElementById("vltTuitionFrame");
  const scoutFrame = document.getElementById("vltScoutFrame");

  if (tuitionFrame && scoutFrame && !prefersReducedMotion) {
    const tuitionSlides = Array.from(tuitionFrame.querySelectorAll(".vlt-slide-item"));
    const scoutSlides = Array.from(scoutFrame.querySelectorAll(".vlt-slide-item"));

    let tuitionIdx = 0;
    let scoutIdx = 0;
    let nextTurn = "scout";

    tuitionSlides.forEach((el, i) => {
      el.style.transform = i === 0 ? "translate3d(0, 0%, 0)" : "translate3d(0, 100%, 0)";
    });
    scoutSlides.forEach((el, i) => {
      el.style.transform = i === 0 ? "translate3d(0%, 0, 0)" : "translate3d(100%, 0, 0)";
    });

    const SLIDE_DURATION_MS = 850;
    const PAUSE_AFTER_SLIDE_MS = 1850;
    const EASE_STR = `transform ${SLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;

    const transitionDirectional = (list, currentIdx, axis) => {
      if (list.length < 2) return currentIdx;
      const nextIdx = (currentIdx + 1) % list.length;
      const currentEl = list[currentIdx];
      const nextEl = list[nextIdx];

      nextEl.style.transition = "none";
      nextEl.style.transform =
        axis === "x" ? "translate3d(100%, 0, 0)" : "translate3d(0, 100%, 0)";

      void nextEl.offsetWidth;

      currentEl.style.transition = EASE_STR;
      nextEl.style.transition = EASE_STR;

      currentEl.style.transform =
        axis === "x" ? "translate3d(-100%, 0, 0)" : "translate3d(0, -100%, 0)";
      nextEl.style.transform = "translate3d(0, 0, 0)";

      return nextIdx;
    };

    const runAlternatingStep = () => {
      const timeOnSlide = performance.now() - slideEnteredAt;
      // Only cycle after the initial piece-by-piece fly-up assembly has completely settled!
      if (!document.hidden && activeIndex === 3 && timeOnSlide > 2200) {
        if (nextTurn === "scout") {
          scoutIdx = transitionDirectional(scoutSlides, scoutIdx, "x");
          nextTurn = "tuition";
        } else {
          tuitionIdx = transitionDirectional(tuitionSlides, tuitionIdx, "y");
          nextTurn = "scout";
        }
      }

      setTimeout(runAlternatingStep, SLIDE_DURATION_MS + PAUSE_AFTER_SLIDE_MS);
    };

    setTimeout(runAlternatingStep, 2600);
  }

  /* Initialize Slide 0 */
  requestAnimationFrame(() => {
    activateSlide(0);
  });
})();
