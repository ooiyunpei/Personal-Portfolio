// Home/Footer.js
// Shared structured dark footer across all pages (Location + wireframe globe, Status, Email, Quick Links, Socials, HCY + OOI YUN PEI).
(function () {
  if (typeof document !== "undefined" && !document.getElementById("yp-jetbrains-mono-font")) {
    var link = document.createElement("link");
    link.id = "yp-jetbrains-mono-font";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap";
    document.head.appendChild(link);
  }
})();

function FooterWireframeGlobeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="w-6 h-6 text-[#1c1c1c]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4.3" ry="9.5" />
      <line x1="12" y1="2.5" x2="12" y2="21.5" />
      <line x1="2.5" y1="12" x2="21.5" y2="12" />
      <path d="M4.2 7.5h15.6" />
      <path d="M4.2 16.5h15.6" />
    </svg>
  );
}

function Footer() {
  const monoStyle = { fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace" };

  return (
    <footer id="footer" className="w-full bg-[#1c1c1c] text-white border-t border-white/20 font-sans select-none shrink-0">
      {/* 第一层：左（Location / Status / Email） | 右（左上 Quick Links + 右侧四个导航链接） */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-white/25">
        {/* 左栏 */}
        <div className="px-6 sm:px-12 md:px-14 pt-8 sm:pt-10 pb-9 sm:pb-10 border-b md:border-b-0 md:border-r border-white/25 flex flex-col justify-start">
          {/* Location */}
          <div>
            <span style={monoStyle} className="block text-xs sm:text-[13px] text-white/60 mb-3">
              Location
            </span>
            <div className="inline-flex items-center gap-3.5 p-2 pr-5 rounded-[10px] border border-white/35 bg-white/[0.02]">
              <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-[7px] bg-[#d4d4d2] flex items-center justify-center shrink-0">
                <FooterWireframeGlobeIcon />
              </span>
              <span style={monoStyle} className="text-xs sm:text-[13.5px] text-white/90">
                Based on Penang, Malaysia
              </span>
            </div>
          </div>

          {/* Status */}
          <div className="mt-9 sm:mt-10">
            <span style={monoStyle} className="block text-xs sm:text-[13px] text-white/60 mb-2.5">
              Status
            </span>
            <p style={monoStyle} className="text-base sm:text-[19px] text-white">
              Open to work / projects
            </p>
          </div>

          {/* Email */}
          <div className="mt-9 sm:mt-10">
            <span style={monoStyle} className="block text-xs sm:text-[13px] text-white/60 mb-2.5">
              Email
            </span>
            <a
              href="mailto:yunpeiooi@gmail.com"
              style={monoStyle}
              className="inline-block text-lg sm:text-[22px] text-white underline underline-offset-[5px] decoration-white/80 hover:text-white/80 transition-colors break-all"
            >
              yunpeiooi@gmail.com
            </a>
          </div>
        </div>

        {/* 右栏：Quick Links 置于右栏左上角（贴近中线），四个页面链接并排靠右对齐 */}
        <div className="px-6 sm:px-12 md:pl-8 lg:pl-10 md:pr-14 pt-8 sm:pt-10 pb-9 sm:pb-10 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-8">
          <span style={monoStyle} className="block text-xs sm:text-[13px] text-white/60 shrink-0 lg:pt-1">
            Quick Links
          </span>

          <nav aria-label="Footer navigation" className="w-full lg:max-w-[500px] lg:ml-auto">
            {[
              { label: "Home", href: "index.html" },
              { label: "About Me", href: "about.html" },
              { label: "Projects", href: "projects.html" },
              { label: "Contact", href: "contact.html" }
            ].map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                className={`group flex items-center justify-between ${
                  idx === 0 ? "pt-0 pb-3.5 sm:pb-4" : "py-3.5 sm:py-4"
                } border-b border-white/45 text-[21px] sm:text-[25px] font-sans font-normal tracking-[-0.01em] transition-colors duration-200 hover:border-white`}
              >
                <span className="transition-transform duration-300 ease-out group-hover:translate-x-2">
                  {item.label}
                </span>
                <svg
                  aria-hidden="true"
                  className="w-4 h-4 sm:w-[18px] sm:h-[18px] transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="19" x2="19" y2="5" />
                  <polyline points="9 5 19 5 19 15" />
                </svg>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* 第二层：GitHub ↗ / LinkedIn ↗ + Design and Built with love by ME 🧡 */}
      <div className="px-6 sm:px-12 md:px-14 py-3.5 border-b border-white/25 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-[12.5px]">
        <div style={monoStyle} className="flex items-center gap-8">
          <a
            href="https://github.com/ooiyunpei"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors"
          >
            <span>GitHub</span>
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="6" y1="18" x2="18" y2="6" />
              <polyline points="9 6 18 6 18 15" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/ooi-yun-pei-53b4362b8/"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors"
          >
            <span>LinkedIn</span>
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="6" y1="18" x2="18" y2="6" />
              <polyline points="9 6 18 6 18 15" />
            </svg>
          </a>
        </div>
        <span className="font-sans text-white/80 inline-flex items-center gap-1.5">
          <span>Design and Built with love by ME</span>
          <svg
            aria-label="orange heart"
            className="w-3.5 h-3.5 text-[#F48434] fill-current shrink-0"
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      </div>

      {/* 第三层：最左下角 HCY_FOOTER_TRANSPARENT.png + 右侧 OOI YUN PEI 往上提并填满横向空间 */}
      <div className="w-full pt-4 sm:pt-6 flex items-end overflow-x-clip">
        <img
          src="images/HCY_FOOTER_TRANSPARENT.png"
          alt="Ooi Yun Pei illustrated avatar"
          loading="lazy"
          decoding="async"
          draggable="false"
          className="block shrink-0 self-end w-[21vw] min-w-[96px] max-w-[330px] h-auto m-0 p-0 select-none pointer-events-none"
        />

        <div
          className="flex-1 min-w-0 pl-3 sm:pl-4 md:pl-5 pr-5 sm:pr-10 md:pr-12 pb-6 sm:pb-9 md:pb-12 flex items-end justify-end"
          style={{ containerType: "inline-size" }}
        >
          <span
            className="font-sans font-extrabold uppercase text-white tracking-[-0.03em] leading-none whitespace-nowrap block"
            style={{ fontSize: "17.4cqw" }}
          >
            OOI YUN PEI
          </span>
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
window.SiteFooter = Footer;
