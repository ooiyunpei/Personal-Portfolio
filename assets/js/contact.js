/**
 * Ooi Yun Pei — Contact Page Interactions (assets/js/contact.js)
 * 1. Switches custom cursor to light contrast while inside the dark portrait card
 * 2. Subtle mouse-depth parallax on the background photograph
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const card = document.getElementById("contactCard");
  const bg = document.getElementById("contactCardBg");

  if (!card) return;

  card.addEventListener(
    "mouseenter",
    () => {
      document.body.classList.add("is-dark-section");
    },
    { passive: true }
  );

  card.addEventListener(
    "mouseleave",
    () => {
      document.body.classList.remove("is-dark-section");
      if (bg && !prefersReducedMotion) {
        bg.style.transform = "scale(1.015) translate3d(0, 0, 0)";
      }
    },
    { passive: true }
  );

  if (bg && !prefersReducedMotion) {
    card.addEventListener(
      "mousemove",
      (e) => {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        bg.style.transform = `scale(1.03) translate3d(${(nx * -14).toFixed(1)}px, ${(ny * -8).toFixed(1)}px, 0)`;
      },
      { passive: true }
    );
  }
})();
