// Home/Preloader.js
// Standalone site-wide greeting preloader — triggers ONLY ONCE per browser session across the entire site.
(function () {
  var STORAGE_KEY = "yp_site_hello_played_v1";
  var HELLO_WORDS = [
    "Hello",
    "你好",
    "Selamat Pagi",
    "Bonjour",
    "Hola",
    "Konnichiwa",
    "Guten Tag",
    "Ciao",
    "Olá"
  ];

  // Keep a no-op React component on window.Preloader for backward compatibility
  window.Preloader = function () {
    return null;
  };

  var alreadyPlayed = false;
  try {
    alreadyPlayed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch (e) {
    alreadyPlayed = false;
  }

  if (alreadyPlayed) {
    window.__YP_PRELOADER_ACTIVE__ = false;
    return;
  }

  try {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
  } catch (e) {}

  window.__YP_PRELOADER_ACTIVE__ = true;

  function mountPreloader() {
    if (!document.body) return;

    var overlay = document.createElement("div");
    overlay.id = "yp-site-preloader";
    overlay.setAttribute("aria-hidden", "true");
    overlay.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:100000",
      "display:flex",
      "align-items:center",
      "justify-content:center",
      "background:#0b0c0b",
      "color:#ffffff",
      "opacity:1",
      "transition:opacity 0.42s cubic-bezier(0.16, 1, 0.3, 1)",
      "user-select:none"
    ].join(";");

    var heading = document.createElement("div");
    heading.style.cssText = [
      "font-family:'Anton', 'Plus Jakarta Sans', sans-serif",
      "font-size:clamp(3.6rem, 8vw, 6rem)",
      "letter-spacing:0.05em",
      "line-height:1",
      "text-align:center",
      "padding:0 1.5rem"
    ].join(";");
    heading.textContent = HELLO_WORDS[0];

    overlay.appendChild(heading);
    document.body.appendChild(overlay);

    var prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    var index = 0;
    var wordTimer = setInterval(function () {
      if (index < HELLO_WORDS.length - 1) {
        index += 1;
        heading.textContent = HELLO_WORDS[index];
      } else {
        clearInterval(wordTimer);
      }
    }, 160);

    setTimeout(function () {
      clearInterval(wordTimer);
      overlay.style.opacity = "0";
      overlay.style.pointerEvents = "none";
      document.documentElement.style.overflow = prevOverflow || "";
      window.__YP_PRELOADER_ACTIVE__ = false;

      setTimeout(function () {
        if (overlay && overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }, 450);
    }, 1680);
  }

  if (document.body) {
    mountPreloader();
  } else {
    document.addEventListener("DOMContentLoaded", mountPreloader, { once: true });
  }
})();
