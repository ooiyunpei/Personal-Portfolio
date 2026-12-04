/**
 * Global Site Enhancements (assets/js/site.js)
 * 1. Semi-transparent black dot custom cursor that grows on button/link hover
 * 2. Animated LED/signboard marquee favicon streaming "YUNPEI"
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     1. Custom Semi-Transparent Black Dot Cursor
     ======================================================================== */
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (hasFinePointer) {
    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursor);

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let isVisible = false;
    let rafId = null;

    const interactiveSelector =
      'a, button, [role="button"], [role="tab"], input, textarea, select, [data-cursor="grow"]';

    const renderCursor = () => {
      const ease = prefersReducedMotion ? 1 : 0.28;
      curX += (mouseX - curX) * ease;
      curY += (mouseY - curY) * ease;

      cursor.style.setProperty("--cx", `${curX.toFixed(2)}px`);
      cursor.style.setProperty("--cy", `${curY.toFixed(2)}px`);

      if (Math.abs(mouseX - curX) > 0.1 || Math.abs(mouseY - curY) > 0.1) {
        rafId = requestAnimationFrame(renderCursor);
      } else {
        rafId = null;
      }
    };

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!isVisible) {
          curX = mouseX;
          curY = mouseY;
          isVisible = true;
          cursor.classList.add("is-visible");
        }
        if (!rafId) {
          rafId = requestAnimationFrame(renderCursor);
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "mouseover",
      (e) => {
        const hit = e.target && e.target.closest && e.target.closest(interactiveSelector);
        cursor.classList.toggle("is-hover", Boolean(hit));
      },
      { passive: true }
    );

    document.addEventListener("mousedown", () => cursor.classList.add("is-pressed"), { passive: true });
    document.addEventListener("mouseup", () => cursor.classList.remove("is-pressed"), { passive: true });
    document.addEventListener("mouseleave", () => {
      isVisible = false;
      cursor.classList.remove("is-visible");
    });
  }

  /* ========================================================================
     2. Animated Signboard Marquee Favicon ("YUNPEI")
     ======================================================================== */
  if (!prefersReducedMotion) {
    let faviconLink = document.querySelector('link[rel="icon"]');
    if (!faviconLink) {
      faviconLink = document.createElement("link");
      faviconLink.rel = "icon";
      document.head.appendChild(faviconLink);
    }
    faviconLink.type = "image/png";

    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      const bannerText = "YUNPEI   \u2022   ";
      let scrollX = 0;

      const drawRoundedSignboard = (x, y, w, h, r) => {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
      };

      const stepFavicon = () => {
        if (document.hidden) return;

        ctx.clearRect(0, 0, size, size);

        // Dark signboard frame
        ctx.save();
        drawRoundedSignboard(2, 2, size - 4, size - 4, 14);
        ctx.fillStyle = "#0B0B0B";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#FF9143";
        ctx.stroke();
        ctx.clip();

        // Subtle signboard top/bottom LED rails
        ctx.fillStyle = "rgba(255, 145, 67, 0.22)";
        ctx.fillRect(0, 8, size, 2);
        ctx.fillRect(0, size - 10, size, 2);

        // Scrolling "YUNPEI" marquee text
        ctx.font = '800 34px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
        ctx.textBaseline = "middle";
        ctx.fillStyle = "#FF9143";

        const loopWidth = ctx.measureText(bannerText).width;
        scrollX = (scrollX + 3.4) % loopWidth;

        ctx.fillText(bannerText, -scrollX, size / 2 + 1);
        ctx.fillText(bannerText, loopWidth - scrollX, size / 2 + 1);

        ctx.restore();

        try {
          faviconLink.href = canvas.toDataURL("image/png");
        } catch (_) {
          // Ignore canvas serialization errors if any
        }
      };

      stepFavicon();
      setInterval(stepFavicon, 110);
    }
  }
})();
