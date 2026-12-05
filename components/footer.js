/**
 * Reusable Site Footer Component (components/footer.js)
 * Drop `<div id="site-footer"></div>` + `<script src="components/footer.js" defer></script>`
 * into any page to render the full-width editorial footer from a single source of truth.
 */

(function () {
  "use strict";

  const mount = document.getElementById("site-footer");
  if (!mount) return;

  const path = (window.location.pathname || "").toLowerCase();
  const isHome =
    path === "/" ||
    path.endsWith("/index.html") ||
    path.endsWith("/portfolio/") ||
    path === "";

  const homeHref = isHome ? "#hero" : "index.html";
  const aboutHref = isHome ? "#about" : "experiences.html";

  mount.innerHTML = `
    <footer class="site-footer" id="footer">
      <div class="footer-container">
        <div class="footer-top">
          <div class="footer-quote-wrap">
            <p class="footer-quote">
              Creative Mindset.<br />
              Digital Skillset.<br />
              Marketing Vision.
            </p>
          </div>

          <nav class="footer-col" aria-label="Footer navigation">
            <p class="footer-col__heading">/Navigate to</p>
            <ul class="footer-col__list">
              <li><a class="footer-col__link" href="${homeHref}">Home</a></li>
              <li><a class="footer-col__link" href="projects.html">Projects</a></li>
              <li><a class="footer-col__link" href="${aboutHref}">About Me</a></li>
              <li><a class="footer-col__link" href="contact.html">Contact</a></li>
            </ul>
          </nav>

          <div class="footer-col">
            <p class="footer-col__heading">Stalk Me :)</p>
            <ul class="footer-col__list">
              <li>
                <a
                  class="footer-col__link"
                  href="https://www.linkedin.com/in/ooi-yun-pei-53b4362b8/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  class="footer-col__link"
                  href="https://github.com/ooiyunpei"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-brand" id="footerBrand">
          <p class="footer-wordmark" id="footerWordmark" aria-hidden="true">OOI YUN PEI</p>
          <div class="footer-avatar">
            <img
              src="images/Home/vector_HCY_RED.jpeg"
              alt="Yun Pei illustrated avatar"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="footer-bottom">
          <p>Ooi Yun Pei 2026 &copy;</p>
          <button type="button" class="footer-credit" id="backToTop">
            <span class="footer-credit__text">Design and Built with Beloved by ME</span>
            <span class="footer-heart" aria-label="love">&#10084;</span>
          </button>
        </div>
      </div>
    </footer>
  `;

  /* Auto-fit "OOI YUN PEI" + avatar circle to span 100% of footer width */
  const footerBrand = document.getElementById("footerBrand");
  const footerWordmark = document.getElementById("footerWordmark");

  const fitFooterBrand = () => {
    if (!footerBrand || !footerWordmark) return;
    const containerWidth = footerBrand.clientWidth;
    if (containerWidth <= 0) return;

    const refPx = 100;
    footerBrand.style.fontSize = `${refPx}px`;
    const wordWidth = footerWordmark.getBoundingClientRect().width;
    const extraEm = 0.14 + 0.92;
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

  /* Smooth scroll back to top */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
