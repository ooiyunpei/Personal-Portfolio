/**
 * Reusable Site Navbar Component (components/navbar.js)
 * Single source of truth for the top navigation bar across all pages.
 * Renders per-letter staggered wave animation + orange active/hover indicator.
 */

(function () {
  "use strict";

  const mount = document.getElementById("site-navbar");
  if (!mount) return;

  const path = (window.location.pathname || "").toLowerCase();
  const isHome =
    path === "/" ||
    path.endsWith("/index.html") ||
    path.endsWith("/portfolio/") ||
    path === "";
  const isProjects = path.includes("project");
  const isAbout = path.includes("about") || path.includes("experience");

  const homeHref = isHome ? "#hero" : "index.html";
  const aboutHref = isHome ? "#about" : "experiences.html";

  const navItems = [
    { label: "Home", href: homeHref, active: isHome },
    { label: "Projects", href: "projects.html", active: isProjects },
    { label: "About", href: aboutHref, active: isAbout }
  ];

  /* Split each word into staggered character tracks so letters jump up one by one */
  const buildWaveLetters = (text) =>
    Array.from(text)
      .map((ch, idx) => {
        const safeChar = ch === " " ? "&nbsp;" : ch;
        return `<span class="nav-char" style="--char-idx: ${idx}"><span class="nav-char__track"><span class="nav-char__glyph">${safeChar}</span><span class="nav-char__glyph nav-char__glyph--clone">${safeChar}</span></span></span>`;
      })
      .join("");

  const linksHtml = navItems
    .map(
      (item) => `
        <li>
          <a
            class="nav-link${item.active ? " is-active" : ""}"
            href="${item.href}"
            aria-label="${item.label}"
            ${item.active ? 'aria-current="page"' : ""}
          >
            <span class="nav-link__word" aria-hidden="true">${buildWaveLetters(item.label)}</span>
          </a>
        </li>`
    )
    .join("");

  const drawerLinksHtml = navItems
    .map(
      (item) =>
        `<a href="${item.href}" class="${item.active ? "is-active" : ""}">${item.label}</a>`
    )
    .join("");

  mount.innerHTML = `
    <header class="site-header" id="siteHeader">
      <nav class="nav-bar" aria-label="Primary Navigation">
        <button
          type="button"
          class="nav-mobile-toggle"
          id="mobileNavToggle"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          aria-controls="mobileNavDrawer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7"></line>
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="17" x2="20" y2="17"></line>
          </svg>
        </button>

        <a class="nav-mobile-brand" href="${homeHref}">Ooi Yun Pei</a>

        <ul class="nav-links">
          ${linksHtml}
        </ul>

        <a class="nav-cta" href="contact.html">
          <span>Let&rsquo;s Connect</span>
          <svg class="nav-cta__arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="4" y1="12" x2="12" y2="4"></line>
            <polyline points="5.5 4 12 4 12 10.5"></polyline>
          </svg>
        </a>
      </nav>
    </header>

    <nav class="nav-mobile-drawer" id="mobileNavDrawer" aria-label="Mobile Navigation" aria-hidden="true">
      ${drawerLinksHtml}
      <a href="contact.html">Let&rsquo;s Connect &#8599;</a>
    </nav>
  `;

  /* Sticky scroll elevation */
  const header = document.getElementById("siteHeader");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Mobile menu drawer */
  const mobileToggle = document.getElementById("mobileNavToggle");
  const mobileDrawer = document.getElementById("mobileNavDrawer");

  if (mobileToggle && mobileDrawer) {
    const setDrawerState = (open) => {
      mobileToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.classList.toggle("is-open", open);
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    };

    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
      setDrawerState(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerState(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileToggle.getAttribute("aria-expanded") === "true") {
        setDrawerState(false);
        mobileToggle.focus();
      }
    });
  }
})();
