// Home/TopBar.js
// Shared floating dark frosted-glass top navigation pill + backdrop overlay across all pages.
function TopBar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [showBackTop, setShowBackTop] = React.useState(false);
  const menuRef = React.useRef(null);

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      setShowBackTop(y > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const navItems = [
    {
      label: "Home",
      hint: "Where it starts",
      href: "/",
      type: "home"
    },
    {
      label: "About",
      hint: "Something 'bout me",
      href: "/about",
      type: "about"
    },
    {
      label: "Projects",
      hint: "Work I've built",
      href: "/projects",
      type: "projects"
    },
    {
      label: "Contact",
      hint: "Let's say hello",
      href: "/contact",
      type: "contact"
    }
  ];

  const isOnHomePage = () => {
    const p = (window.location.pathname || "").toLowerCase();
    return p === "/" || p.endsWith("/") || p.endsWith("/index.html") || p.endsWith("index.html");
  };

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavClick = (e, item) => {
    if (item.type === "home" && isOnHomePage()) {
      e.preventDefault();
      setIsOpen(false);
      if (window.location.hash) {
        window.history.replaceState(null, document.title, window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setIsOpen(false);
  };

  return (
    <React.Fragment>
      {/* Full-Screen Dark Backdrop Overlay when Menu is Open */}
      <div
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-[9990] bg-black/55 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Floating Deep Charcoal Glass Menu Card */}
      <header
        id="yp-top-menu-header"
        ref={menuRef}
        className={`fixed top-3.5 sm:top-4 left-1/2 -translate-x-1/2 z-[9995] w-[calc(100vw-28px)] max-w-[468px] rounded-[14px] border border-white/15 overflow-hidden font-sans select-none transition-shadow duration-300 ${
          isOpen
            ? "shadow-[0_28px_60px_rgba(0,0,0,0.5)]"
            : "shadow-[0_12px_30px_rgba(0,0,0,0.24)]"
        }`}
        style={{
          backgroundColor: "rgba(20, 22, 20, 0.9)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)"
        }}
      >
        {/* Top Header Bar: Avatar + "Yunpei's Portfolio" + Equal-Thickness SVG 3-Line Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="yp-top-menu-dropdown"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="w-full h-[56px] px-4 flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer hover:bg-white/[0.04] transition-colors focus:outline-none"
        >
          <span className="min-w-0 flex items-center gap-3">
            <span className="w-[34px] h-[34px] rounded-full overflow-hidden shrink-0 bg-[#DCE2E6] ring-1 ring-white/25">
              <img
                src="images/Favicon%20V3.webp"
                alt="Yunpei"
                className="w-full h-full object-cover"
              />
            </span>
            <span className="text-[14px] sm:text-[14.5px] font-bold text-white tracking-[-0.01em] truncate">
              Yunpei’s Portfolio
            </span>
          </span>

          {/* Vector SVG 3-Line Icon so all 3 bars render with 100% identical stroke thickness across any Windows DPI scale */}
          <span className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              shapeRendering="geometricPrecision"
              className="overflow-visible"
            >
              <line
                x1="2.5"
                y1="11"
                x2="19.5"
                y2="11"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                style={{
                  transformOrigin: "11px 11px",
                  transform: isOpen ? "translateY(0px) rotate(45deg)" : "translateY(-5px) rotate(0deg)",
                  transition: "transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
              />
              <line
                x1="2.5"
                y1="11"
                x2="19.5"
                y2="11"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                style={{
                  transformOrigin: "11px 11px",
                  opacity: isOpen ? 0 : 1,
                  transform: isOpen ? "scaleX(0)" : "scaleX(1)",
                  transition: "opacity 0.18s ease, transform 0.2s ease"
                }}
              />
              <line
                x1="2.5"
                y1="11"
                x2="19.5"
                y2="11"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                style={{
                  transformOrigin: "11px 11px",
                  transform: isOpen ? "translateY(0px) rotate(-45deg)" : "translateY(5px) rotate(0deg)",
                  transition: "transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
              />
            </svg>
          </span>
        </button>

        {/* Expandable Dropdown Panel */}
        <div
          id="yp-top-menu-dropdown"
          style={{
            display: "grid",
            gridTemplateRows: isOpen ? "1fr" : "0fr",
            transition: "grid-template-rows 0.34s cubic-bezier(0.16, 1, 0.3, 1)"
          }}
        >
          <div className="overflow-hidden">
            <nav aria-label="Site navigation">
              <ul className="list-none m-0 p-0">
                {navItems.map((item) => (
                  <li key={item.label} className="border-t border-white/15">
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className="h-[52px] px-5 flex items-center justify-between gap-3 text-white text-[14.5px] font-bold tracking-[-0.01em] hover:bg-white/[0.08] transition-colors duration-150 group/row"
                    >
                      <span>{item.label}</span>

                      {/* Right side: Hover short description + rotating "+" icon */}
                      <span className="flex items-center gap-2.5 shrink-0">
                        <span className="text-[12px] font-medium text-white/60 tracking-normal opacity-0 translate-x-2 group-hover/row:opacity-100 group-hover/row:translate-x-0 transition-all duration-200 ease-out pointer-events-none">
                          {item.hint}
                        </span>
                        <svg
                          aria-hidden="true"
                          className="w-3.5 h-3.5 text-white/95 shrink-0 transition-transform duration-200 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="6" y1="18" x2="18" y2="6" />
                          <polyline points="9 6 18 6 18 15" />
                        </svg>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Bottom Full-Width Contact CTA Button with Top-Right Diagonal Arrow */}
            <div className="border-t border-white/15 px-4 py-3.5">
              <a
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full h-[42px] px-4 rounded-[9px] bg-[#E5E5E0] hover:bg-white text-[#161816] text-[13.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-all duration-200 shadow-sm group/cta"
              >
                <span>Work with Me</span>
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="8 7 17 7 17 16" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* 全站右下角 Back to Top 橙色小球 + 白色向上箭头 */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed right-5 md:right-7 bottom-20 md:bottom-7 z-[85] w-12 h-12 rounded-full bg-[#F48434] hover:bg-[#e06f20] text-white shadow-[0_10px_26px_rgba(244,132,52,0.4)] flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showBackTop
            ? "opacity-100 translate-y-0 pointer-events-auto hover:-translate-y-1"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <svg
          aria-hidden="true"
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="19" x2="12" y2="5" />
          <polyline points="5 12 12 5 19 12" />
        </svg>
      </button>
    </React.Fragment>
  );
}

window.TopBar = TopBar;
window.SiteMenu = TopBar;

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
      }
    },
    true
  );
}
