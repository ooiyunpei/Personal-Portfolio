// Home/Preloader.js
// Site-wide "Y [4 photos] P" expanding preloader with 0% -> 100% counter that shrinks & morphs directly into the Top Menu.
// Triggers once per browser session across the site (pass ?preloader=1 in URL anytime to force-preview).
(function () {
  // Local dev server shim (VS Code Live Server 127.0.0.1 / localhost):
  // GitHub Pages natively serves extensionless URLs (/about -> about.html), whereas VS Code Live Server
  // does not rewrite /contact -> /contact.html and treats /projects as the Windows case-insensitive Projects/ folder.
  // Intercept internal extensionless clicks ONLY on localhost/127.0.0.1 so both local preview and production SEO work seamlessly.
  if (
    typeof window !== "undefined" &&
    !window.__ypLocalLinkShimInstalled &&
    (window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost")
  ) {
    window.__ypLocalLinkShimInstalled = true;
    document.addEventListener(
      "click",
      function (e) {
        var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
        if (!a) return;
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
        var rawHref = a.getAttribute("href") || "";
        var m = rawHref.match(/^\/(about|projects|certifications|contact|volunteering|coming-soon)([#?].*)?$/i);
        if (m) {
          e.preventDefault();
          window.location.href = "/" + m[1].toLowerCase() + ".html" + (m[2] || "");
        } else if (rawHref === "/" || /^\/([#?].+)$/.test(rawHref)) {
          e.preventDefault();
          var suffix = rawHref === "/" ? "" : rawHref.slice(1);
          window.location.href = "/index.html" + suffix;
        }
      },
      true
    );
  }

  // Site-wide custom scrollbar: smooth RGB fade between light (#e3e3df) and dark (#161816) sections, thumb stays brand orange (#F48434)
  if (typeof document !== "undefined" && !document.getElementById("yp-scrollbar-style")) {
    var sbStyle = document.createElement("style");
    sbStyle.id = "yp-scrollbar-style";
    sbStyle.textContent =
      ":root { --yp-sb-track: #e3e3df; }\n" +
      "html { scrollbar-width: thin; scrollbar-color: #F48434 var(--yp-sb-track); }\n" +
      "::-webkit-scrollbar { width: 10px; height: 10px; }\n" +
      "::-webkit-scrollbar-track { background: var(--yp-sb-track); }\n" +
      "::-webkit-scrollbar-thumb { background: #F48434; border-radius: 9999px; border: 2px solid var(--yp-sb-track); }\n" +
      "::-webkit-scrollbar-thumb:hover { background: #e06f20; }\n";
    (document.head || document.documentElement).appendChild(sbStyle);

    var sbCurrent = 0; // 0 = light (#e3e3df), 1 = dark (#161816)
    var sbTarget = 0;
    var sbAnimRaf = null;

    var renderSbColor = function () {
      sbCurrent += (sbTarget - sbCurrent) * 0.14;
      if (Math.abs(sbTarget - sbCurrent) < 0.008) {
        sbCurrent = sbTarget;
      }
      var r = Math.round(227 + (22 - 227) * sbCurrent);
      var g = Math.round(227 + (24 - 227) * sbCurrent);
      var b = Math.round(223 + (22 - 223) * sbCurrent);
      document.documentElement.style.setProperty("--yp-sb-track", "rgb(" + r + "," + g + "," + b + ")");
      if (sbCurrent !== sbTarget) {
        sbAnimRaf = requestAnimationFrame(renderSbColor);
      } else {
        sbAnimRaf = null;
      }
    };

    var updateScrollbarTheme = function () {
      var vh = window.innerHeight || 800;
      var probeY = vh * 0.55;
      var darkSections = document.querySelectorAll("footer, section.bg-\\[\\#0b0c0b\\], section.bg-\\[\\#070807\\]");
      var isDarkInView = false;
      for (var i = 0; i < darkSections.length; i++) {
        var rect = darkSections[i].getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isDarkInView = true;
          break;
        }
      }
      var nextTarget = isDarkInView ? 1 : 0;
      if (nextTarget !== sbTarget) {
        sbTarget = nextTarget;
        if (sbAnimRaf === null) {
          sbAnimRaf = requestAnimationFrame(renderSbColor);
        }
      }
    };

    window.addEventListener("scroll", updateScrollbarTheme, { passive: true });
    window.addEventListener("resize", updateScrollbarTheme);
    setTimeout(updateScrollbarTheme, 600);
  }

  var STORAGE_KEY = "yp_site_preloader_v2";
  var PHOTOS = [
    "images/SCOUT_D4P_SESSION.webp",
    "images/YUNPEI_PRESMAT.webp",
    "images/YUNPEI_GEORGETOWN.webp",
    "images/ECS_JEN.webp"
  ];
  // Inner-to-outer reveal order so photos emerge outward from the center one by one:
  // [Y] [0] [1] [2] [3] [P] -> reveal 1, then 2, then 0, then 3
  var REVEAL_ORDER = [1, 2, 0, 3];

  // Keep a no-op React component on window.Preloader for backward compatibility
  window.Preloader = function () {
    return null;
  };

  var forcePreview = false;
  try {
    forcePreview =
      window.location &&
      window.location.search &&
      window.location.search.indexOf("preloader=1") !== -1;
  } catch (e) {
    forcePreview = false;
  }

  var alreadyPlayed = false;
  if (!forcePreview) {
    try {
      alreadyPlayed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch (e) {
      alreadyPlayed = false;
    }
  }

  if (alreadyPlayed) {
    window.__YP_PRELOADER_ACTIVE__ = false;
    return;
  }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch (e) {}

  window.__YP_PRELOADER_ACTIVE__ = true;

  function getTargetTopBarRect() {
    var el = document.getElementById("yp-top-menu-header");
    if (el) {
      var r = el.getBoundingClientRect();
      if (r && r.width > 40 && r.height > 20) {
        return {
          top: r.top,
          left: r.left,
          width: r.width,
          height: 56
        };
      }
    }
    var vw = window.innerWidth || document.documentElement.clientWidth || 1280;
    var w = Math.min(468, Math.max(240, vw - 28));
    var topOffset = vw >= 640 ? 16 : 14;
    return {
      top: topOffset,
      left: (vw - w) / 2,
      width: w,
      height: 56
    };
  }

  function mountPreloader() {
    if (!document.body) return;

    // Inject scoped styles for responsive slot sizing, center-outward pop, and TopBar handover
    var styleEl = document.createElement("style");
    styleEl.id = "yp-site-preloader-styles";
    styleEl.textContent = [
      ":root {",
      "  --yp-pre-slot: clamp(56px, 8.2vw, 102px);",
      "  --yp-pre-gap: clamp(4px, 0.65vw, 8px);",
      "  --yp-pre-letter: clamp(58px, 8.6vw, 108px);",
      "}",
      "body.yp-preloader-running #yp-top-menu-header {",
      "  opacity: 0 !important;",
      "  pointer-events: none !important;",
      "}",
      "body.yp-preloader-handover #yp-top-menu-header {",
      "  opacity: 1 !important;",
      "  transition: opacity 0.16s ease !important;",
      "}",
      "#yp-site-preloader {",
      "  position: fixed;",
      "  top: 0px;",
      "  left: 0px;",
      "  width: 100vw;",
      "  height: 100vh;",
      "  z-index: 100000;",
      "  background-color: #1e1e1e;",
      "  border: 1px solid rgba(255, 255, 255, 0);",
      "  border-radius: 0px;",
      "  overflow: hidden;",
      "  user-select: none;",
      "  box-sizing: border-box;",
      "  will-change: top, left, width, height, border-radius;",
      "}",
      "#yp-site-preloader.yp-morphing {",
      "  transition:",
      "    top 0.74s cubic-bezier(0.22, 1, 0.36, 1),",
      "    left 0.74s cubic-bezier(0.22, 1, 0.36, 1),",
      "    width 0.74s cubic-bezier(0.22, 1, 0.36, 1),",
      "    height 0.74s cubic-bezier(0.22, 1, 0.36, 1),",
      "    border-radius 0.74s cubic-bezier(0.22, 1, 0.36, 1),",
      "    background-color 0.55s ease,",
      "    border-color 0.55s ease,",
      "    box-shadow 0.55s ease;",
      "}",
      ".yp-pre-stage {",
      "  position: absolute;",
      "  inset: 0;",
      "  display: flex;",
      "  flex-direction: column;",
      "  align-items: center;",
      "  justify-content: center;",
      "  transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);",
      "}",
      ".yp-pre-row {",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "}",
      ".yp-pre-letter {",
      "  font-family: 'Anton', 'Plus Jakarta Sans', sans-serif;",
      "  font-size: var(--yp-pre-letter);",
      "  line-height: 0.92;",
      "  color: #ffffff;",
      "  letter-spacing: -0.01em;",
      "  padding: 0 4px;",
      "  flex-shrink: 0;",
      "}",
      ".yp-pre-slot {",
      "  width: 0px;",
      "  height: var(--yp-pre-slot);",
      "  margin: 0px;",
      "  overflow: hidden;",
      "  opacity: 0;",
      "  transform: scale(0.35);",
      "  flex-shrink: 0;",
      "  background: #2b2c2b;",
      "  transition:",
      "    width 0.48s cubic-bezier(0.22, 1, 0.36, 1),",
      "    margin 0.48s cubic-bezier(0.22, 1, 0.36, 1),",
      "    opacity 0.34s ease,",
      "    transform 0.52s cubic-bezier(0.22, 1.18, 0.36, 1);",
      "}",
      ".yp-pre-slot.yp-open {",
      "  width: var(--yp-pre-slot);",
      "  margin: 0 var(--yp-pre-gap);",
      "  opacity: 1;",
      "  transform: scale(1);",
      "}",
      ".yp-pre-slot img {",
      "  width: 100%;",
      "  height: 100%;",
      "  object-fit: cover;",
      "  display: block;",
      "}",
      ".yp-pre-pct {",
      "  margin-top: clamp(22px, 3.2vh, 36px);",
      "  font-family: 'Plus Jakarta Sans', sans-serif;",
      "  font-size: 13px;",
      "  font-weight: 500;",
      "  letter-spacing: 0.03em;",
      "  color: rgba(255, 255, 255, 0.9);",
      "  font-variant-numeric: tabular-nums;",
      "}",
      ".yp-pre-pill-clone {",
      "  position: absolute;",
      "  inset: 0;",
      "  height: 56px;",
      "  padding: 0 16px;",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 12px;",
      "  opacity: 0;",
      "  pointer-events: none;",
      "  font-family: 'Plus Jakarta Sans', sans-serif;",
      "  transition: opacity 0.3s ease 0.28s;",
      "}"
    ].join("\n");
    document.head.appendChild(styleEl);

    document.body.classList.add("yp-preloader-running");
    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    var overlay = document.createElement("div");
    overlay.id = "yp-site-preloader";
    overlay.setAttribute("aria-hidden", "true");

    // Layer A: Center Y [4 photos] P + Percentage
    var stage = document.createElement("div");
    stage.className = "yp-pre-stage";

    var row = document.createElement("div");
    row.className = "yp-pre-row";

    var letterY = document.createElement("span");
    letterY.className = "yp-pre-letter";
    letterY.textContent = "Y";
    row.appendChild(letterY);

    var slotEls = [];
    var loadedImages = 0;
    for (var i = 0; i < PHOTOS.length; i++) {
      var slot = document.createElement("div");
      slot.className = "yp-pre-slot";
      var img = document.createElement("img");
      img.alt = "";
      img.decoding = "async";
      img.onload = img.onerror = function () {
        loadedImages += 1;
      };
      img.src = PHOTOS[i];
      slot.appendChild(img);
      row.appendChild(slot);
      slotEls.push(slot);
    }

    var letterP = document.createElement("span");
    letterP.className = "yp-pre-letter";
    letterP.textContent = "P";
    row.appendChild(letterP);

    var pctEl = document.createElement("div");
    pctEl.className = "yp-pre-pct";
    pctEl.textContent = "0%";

    stage.appendChild(row);
    stage.appendChild(pctEl);

    // Layer B: TopBar preview inside shrinking container for a seamless morph into Top Menu
    var pillClone = document.createElement("div");
    pillClone.className = "yp-pre-pill-clone";
    pillClone.innerHTML = [
      '<span style="min-width:0;display:flex;align-items:center;gap:12px;">',
      '  <span style="width:34px;height:34px;border-radius:9999px;overflow:hidden;flex-shrink:0;background:#DCE2E6;box-shadow:0 0 0 1px rgba(255,255,255,0.25);">',
      '    <img src="images/Favicon%20V3.webp" alt="" style="width:100%;height:100%;object-fit:cover;display:block;" />',
      "  </span>",
      '  <span style="font-size:14.5px;font-weight:700;color:#ffffff;letter-spacing:-0.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Yunpei\u2019s Portfolio</span>',
      "</span>",
      '<span style="width:36px;height:36px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">',
      '  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">',
      '    <line x1="2.5" y1="6" x2="19.5" y2="6" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />',
      '    <line x1="2.5" y1="11" x2="19.5" y2="11" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />',
      '    <line x1="2.5" y1="16" x2="19.5" y2="16" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" />',
      "  </svg>",
      "</span>"
    ].join("");

    overlay.appendChild(stage);
    overlay.appendChild(pillClone);
    document.body.appendChild(overlay);

    // Pop out the 4 photos one by one from center outward
    var popBaseDelay = 220;
    var popStep = 360;
    for (var k = 0; k < REVEAL_ORDER.length; k++) {
      (function (slotIndex, delay) {
        setTimeout(function () {
          if (slotEls[slotIndex]) {
            slotEls[slotIndex].classList.add("yp-open");
          }
        }, delay);
      })(REVEAL_ORDER[k], popBaseDelay + k * popStep);
    }

    // Smooth percentage counter 0% -> 100%, guaranteed to wait until all 4 photos have expanded
    var startTime = performance.now();
    var minDuration = 2050; // All 4 slots finish expanding around ~1.8s
    var maxWaitForAssets = 2750;
    var currentPct = 0;
    var morphStarted = false;

    function beginMorphToTopMenu() {
      if (morphStarted) return;
      morphStarted = true;

      // Brief pause at 100% so user sees the completed state clearly
      setTimeout(function () {
        var target = getTargetTopBarRect();

        // Restore page scroll immediately as background shrinks away
        document.documentElement.style.overflow = prevOverflow || "";

        // Fade out Y [photos] P stage and cross-fade in the Top Menu bar inside the shrinking box
        stage.style.opacity = "0";
        stage.style.transform = "scale(0.45)";
        pillClone.style.opacity = "1";

        overlay.classList.add("yp-morphing");
        // Force style flush before applying target rect
        void overlay.offsetWidth;

        overlay.style.top = target.top + "px";
        overlay.style.left = target.left + "px";
        overlay.style.width = target.width + "px";
        overlay.style.height = target.height + "px";
        overlay.style.borderRadius = "14px";
        overlay.style.backgroundColor = "rgba(20, 22, 20, 0.9)";
        overlay.style.borderColor = "rgba(255, 255, 255, 0.15)";
        overlay.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.24)";

        // Handover to the real interactive TopBar the instant the shrink lands
        setTimeout(function () {
          document.body.classList.remove("yp-preloader-running");
          document.body.classList.add("yp-preloader-handover");
          window.__YP_PRELOADER_ACTIVE__ = false;

          overlay.style.transition = "opacity 0.16s ease";
          overlay.style.opacity = "0";
          overlay.style.pointerEvents = "none";

          setTimeout(function () {
            document.body.classList.remove("yp-preloader-handover");
            if (overlay && overlay.parentNode) {
              overlay.parentNode.removeChild(overlay);
            }
            if (styleEl && styleEl.parentNode) {
              styleEl.parentNode.removeChild(styleEl);
            }
          }, 180);
        }, 750);
      }, 240);
    }

    function tick(now) {
      var elapsed = now - startTime;
      var timeRatio = Math.min(1, elapsed / minDuration);
      // Ease out cubic curve
      var eased = 1 - Math.pow(1 - timeRatio, 2.4);
      var allPhotosReady = loadedImages >= PHOTOS.length || elapsed >= maxWaitForAssets;

      var targetPct = Math.floor(eased * (allPhotosReady ? 100 : 94));
      if (timeRatio >= 1 && allPhotosReady) {
        targetPct = 100;
      }

      if (targetPct > currentPct) {
        currentPct = targetPct;
        pctEl.textContent = currentPct + "%";
      }

      if (currentPct >= 100) {
        beginMorphToTopMenu();
        return;
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  if (document.body) {
    mountPreloader();
  } else {
    document.addEventListener("DOMContentLoaded", mountPreloader, { once: true });
  }
})();
