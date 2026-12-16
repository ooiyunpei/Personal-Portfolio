// Projects/ProjectsApp.js
const { useState, useEffect } = React;

const COMING_SOON_SQUARE_IMG = "images/Projects/cards_bg/Coming%20Soon-Transparent.webp";

// V2 风格 60fps 零延迟自定义鼠标圆点：平时为半透明深灰圆点，移入按钮放大，移入项目图变形为 View / 白底深灰字 Deploying Soon
function ProjectsCustomCursor({ cursorMode }) {
  const posRef = React.useRef(null);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq || !mq.matches) return;
    setHasFinePointer(true);

    let targetX = -120;
    let targetY = -120;
    let curX = -120;
    let curY = -120;
    let rafId = null;
    let shown = false;

    const tick = () => {
      curX += (targetX - curX) * 0.42;
      curY += (targetY - curY) * 0.42;

      if (posRef.current) {
        posRef.current.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      }

      if (Math.abs(targetX - curX) > 0.08 || Math.abs(targetY - curY) > 0.08) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!shown) {
        curX = targetX;
        curY = targetY;
        shown = true;
        setVisible(true);
        if (posRef.current) {
          posRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
        }
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onLeave = () => {
      shown = false;
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!hasFinePointer) return null;

  const isView = cursorMode === "view";
  const isSoon = cursorMode === "soon";
  const isGrow = cursorMode === "grow";

  let bubbleStyle = {
    width: "18px",
    height: "18px",
    backgroundColor: "rgba(22, 24, 22, 0.42)",
    color: "transparent",
    border: "0px solid transparent"
  };

  if (isGrow) {
    bubbleStyle = {
      width: "46px",
      height: "46px",
      backgroundColor: "rgba(22, 24, 22, 0.22)",
      color: "transparent",
      border: "0px solid transparent"
    };
  } else if (isView) {
    bubbleStyle = {
      width: "96px",
      height: "96px",
      backgroundColor: "#262826",
      color: "#FFFFFF",
      border: "1.5px solid rgba(255, 255, 255, 0.14)",
      boxShadow: "0 14px 32px rgba(0, 0, 0, 0.24)"
    };
  } else if (isSoon) {
    bubbleStyle = {
      width: "106px",
      height: "106px",
      backgroundColor: "#FFFFFF",
      color: "#2B2D2B",
      border: "1.5px solid rgba(43, 45, 43, 0.28)",
      boxShadow: "0 14px 32px rgba(0, 0, 0, 0.16)"
    };
  }

  return (
    <div
      ref={posRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[10100] pointer-events-none will-change-transform"
      style={{ transform: "translate3d(-120px, -120px, 0)" }}
    >
      <div
        style={{
          ...bubbleStyle,
          transition:
            "width 0.28s cubic-bezier(0.22, 1, 0.36, 1), height 0.28s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.24s ease, color 0.2s ease, border-color 0.24s ease, opacity 0.2s ease"
        }}
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center text-center px-2.5 select-none ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {isView && (
          <span className="text-[14px] font-semibold tracking-tight leading-none text-white">
            View
          </span>
        )}
        {isSoon && (
          <span className="text-[11.5px] font-bold tracking-tight leading-tight text-[#2B2D2B]">
            Deploying Soon
          </span>
        )}
      </div>
    </div>
  );
}

// PART 1 子组件：1:1 正方形 Grid View 项目卡（鼠标移入图片时直接触发零延迟 Cursor 圆球变形）
function ProjectSquareCard({ project, index, onCursorModeChange }) {
  const hasImage = Boolean(project.bgImage);
  const imgSrc = hasImage ? project.bgImage : COMING_SOON_SQUARE_IMG;

  const mediaBox = (
    <div
      onMouseEnter={() => onCursorModeChange(project.deployed ? "view" : "soon")}
      onMouseLeave={() => onCursorModeChange("dot")}
      className={`project-cursor-zone relative w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center ${
        hasImage
          ? "bg-[#d8d7d0]"
          : "bg-[#dcdbd4] border border-[#0b0c0b]/10 p-[16%]"
      }`}
    >
      <img
        src={imgSrc}
        alt={project.gridTitle}
        loading="lazy"
        decoding="async"
        className={`w-full h-full transition-transform duration-500 ease-out group-hover/gcard:scale-[1.03] ${
          hasImage ? "object-cover" : "object-contain"
        }`}
      />
    </div>
  );

  return (
    <article
      className="v2-stagger-item group/gcard flex flex-col"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {project.deployed && project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.gridTitle}`}
          className="block focus:outline-none"
        >
          {mediaBox}
        </a>
      ) : (
        <div
          tabIndex={0}
          aria-label={`${project.gridTitle} — Deploying Soon`}
          className="block cursor-default"
        >
          {mediaBox}
        </div>
      )}

      <h2 className="mt-4 text-lg sm:text-xl md:text-[22px] font-medium tracking-tight text-[#0b0c0b]">
        {project.gridTitle}
      </h2>
      <div className="my-2.5 h-px w-full bg-[#0b0c0b]/25" aria-hidden="true" />
      <div className="flex items-center justify-between text-xs sm:text-[13px] text-[#0b0c0b]/75">
        <span>{project.projectType}</span>
        <span>{project.year}</span>
      </div>
    </article>
  );
}

// 1. 跑马灯流动状态下的 Icon 卡片
function FlowToolCard({ item }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-[#deded9]/85 border-[1.8px] border-[#0b0c0b]/15 hover:border-[#0b0c0b] hover:bg-[#deded9] transition-all duration-300 shadow-sm shrink-0 w-28 h-28 mx-3 group">
      <div className="w-10 h-10 flex items-center justify-center group-hover:scale-115 transition-transform duration-300">
        {item.imgSrc ? (
          <img
            src={item.imgSrc}
            alt={item.name}
            className="max-w-full max-h-full object-contain"
            onError={(e) => {
              if (!e.target.dataset.triedPublic) {
                e.target.dataset.triedPublic = "true";
                e.target.src = "public/" + item.imgSrc;
              }
            }}
          />
        ) : (
          <i className={`${item.icon} text-3xl sm:text-4xl`}></i>
        )}
      </div>
      <span className="text-[11px] font-bold text-[#0b0c0b]/80 group-hover:text-[#0b0c0b] tracking-tight mt-2 text-center transition-colors">
        {item.name}
      </span>
    </div>
  );
}

// 2. Blueprint 极简线框网格系统
function BlueprintToolItem({ item }) {
  return (
    <div className="relative group p-6 sm:p-8 flex items-center gap-5 border-b border-r border-[#0b0c0b]/15 hover:bg-[#0b0c0b]/[0.02] transition-colors">
      {/* 4角十字靶心准星标绘（右下角） */}
      <div className="absolute -bottom-2 -right-2 w-4 h-4 pointer-events-none text-[#0b0c0b]/30 z-10 flex items-center justify-center font-mono text-xs select-none">
        +
      </div>

      {/* 极简圆角方形图标底座 */}
      <div className="w-14 h-14 rounded-2xl bg-[#deded9] border-[1.8px] border-[#0b0c0b]/20 flex items-center justify-center shrink-0 shadow-sm group-hover:border-[#0b0c0b] group-hover:scale-105 transition-all duration-300">
        {item.imgSrc ? (
          <img
            src={item.imgSrc}
            alt={item.name}
            className="w-8 h-8 object-contain"
            onError={(e) => {
              if (!e.target.dataset.triedPublic) {
                e.target.dataset.triedPublic = "true";
                e.target.src = "public/" + item.imgSrc;
              }
            }}
          />
        ) : (
          <i className={`${item.icon} text-3xl`}></i>
        )}
      </div>

      {/* 软件标题 */}
      <div>
        <h4 className="text-base sm:text-lg font-bold text-[#0b0c0b] tracking-tight group-hover:translate-x-1 transition-transform duration-200">
          {item.name}
        </h4>
        <span className="text-[11px] font-mono text-[#7C837A] tracking-wider uppercase">
          Dev / Tool
        </span>
      </div>
    </div>
  );
}

function ProjectsPage() {
  const [viewMode, setViewMode] = useState("marquee");
  
  // 顶部 Projects 筛选分类与 List / Grid 视图状态 + V2 自定义鼠标状态
  const [activeTab, setActiveTab] = useState("all");
  const [projectLayout, setProjectLayout] = useState("list"); // "list" | "grid"
  const [cursorMode, setCursorMode] = useState("dot"); // "dot" | "grow" | "view" | "soon"

  useEffect(() => {
    const interactiveSelector = 'a, button, [role="button"], [role="tab"]';
    const onOver = (e) => {
      const target = e.target;
      if (!target || !target.closest) return;
      // If inside a project-cursor-zone, let the zone's own view/soon state take precedence
      if (target.closest(".project-cursor-zone")) return;
      const hit = target.closest(interactiveSelector);
      setCursorMode(hit ? "grow" : "dot");
    };
    document.addEventListener("mouseover", onOver, { passive: true });
    return () => document.removeEventListener("mouseover", onOver);
  }, []);

  // Design CV 合集卡片：折叠展开与弹窗状态（卡内单张 / Grid 切换）
  const [isDesignExpanded, setIsDesignExpanded] = useState(false);
  const [activeCollection, setActiveCollection] = useState(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [modalDisplayMode, setModalDisplayMode] = useState("single"); // "single" | "grid"

  const tools = window.allTools || [];
  const allProjects = window.projectsList || [];
  const categories = window.projectCategories || [
    { id: "all", label: "All" }
  ];
  const designCollections = window.designCvCollections || [];

  const DESIGN_INITIAL_COUNT = 8;
  const shouldShowMoreDesigns = designCollections.length > DESIGN_INITIAL_COUNT;
  const displayedCollections = shouldShowMoreDesigns && !isDesignExpanded
    ? designCollections.slice(0, DESIGN_INITIAL_COUNT)
    : designCollections;

  const openCollectionModal = (collection) => {
    setActiveCollection(collection);
    setActiveSlideIndex(0);
    setModalDisplayMode("single");
  };

  const closeCollectionModal = () => {
    setActiveCollection(null);
  };

  const currentModalSlide =
    activeCollection && activeCollection.items[activeSlideIndex]
      ? activeCollection.items[activeSlideIndex]
      : null;

  useEffect(() => {
    if (!activeCollection) return;
    const totalInCard = activeCollection.items.length;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveCollection(null);
      } else if (modalDisplayMode === "single" && totalInCard > 1 && e.key === "ArrowRight") {
        setActiveSlideIndex((prev) => (prev + 1) % totalInCard);
      } else if (modalDisplayMode === "single" && totalInCard > 1 && e.key === "ArrowLeft") {
        setActiveSlideIndex((prev) => (prev - 1 + totalInCard) % totalInCard);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeCollection, modalDisplayMode]);

  // 1. 按 Category 筛选顶部项目列表
  const filteredProjects = activeTab === "all"
    ? allProjects
    : allProjects.filter((p) => p.type === activeTab);

  // 跑马灯 3 行切分
  const perRowCount = Math.ceil(tools.length / 3);
  const row1 = tools.slice(0, perRowCount);
  const row2 = tools.slice(perRowCount, perRowCount * 2);
  const row3 = tools.slice(perRowCount * 2);

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between bg-[#e3e3df] text-[#0b0c0b] font-sans select-none overflow-x-hidden">
      {/* V2 风格零延迟变形鼠标圆点 */}
      <ProjectsCustomCursor cursorMode={cursorMode} />

      {/* 全站共享毛玻璃悬浮菜单 */}
      {window.TopBar ? <window.TopBar /> : null}

      {/* 主页面内容 */}
      <main className="w-full flex-1 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-24 md:pt-28 pb-10 md:pb-14">
        
        {/* 页面主标题 */}
        <div className="wipe-mask mb-8 md:mb-10">
          <h1 className="wipe-title font-anton text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight uppercase leading-none text-[#0b0c0b]">
            PROJECTS
          </h1>
        </div>

        {/* PART 1：Projects 区域（分类按钮 + List / Grid 切换） */}
        <section className="fade-float-in mb-24">
          {/* 顶部筛选栏 + 右侧 List/Grid 视图切换器（深灰主题色） */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-12">
            {/* 左侧分类按钮组 */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3" role="tablist" aria-label="Filter projects">
              {categories.map((cat, idx) => {
                const isActive = activeTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setCursorMode("dot");
                      setActiveTab(cat.id);
                    }}
                    style={{ animationDelay: `${120 + idx * 55}ms` }}
                    className={`v2-stagger-item h-[44px] sm:h-[48px] px-5 sm:px-6 min-w-[132px] sm:min-w-[148px] rounded-[8px] text-xs sm:text-[13px] tracking-tight transition-all duration-200 ${
                      isActive
                        ? "bg-[#2B2D2B] text-white border border-[#2B2D2B] font-semibold shadow-sm"
                        : "bg-transparent border border-[#0b0c0b]/35 text-[#0b0c0b] font-medium hover:border-[#0b0c0b] hover:-translate-y-0.5"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* 右侧 List / Grid 视图切换按钮（统一深灰高亮，不使用橙色） */}
            <div className="hidden md:inline-flex items-center gap-2.5" role="group" aria-label="Switch project layout">
              <button
                type="button"
                onClick={() => {
                  setCursorMode("dot");
                  setProjectLayout("list");
                }}
                aria-pressed={projectLayout === "list"}
                aria-label="List view"
                title="List view"
                style={{ animationDelay: "340ms" }}
                className={`v2-stagger-item w-[46px] h-[46px] rounded-[8px] border flex items-center justify-center transition-all duration-200 ${
                  projectLayout === "list"
                    ? "bg-[#2B2D2B] border-[#2B2D2B] text-white shadow-sm"
                    : "bg-transparent border-[#0b0c0b]/35 text-[#0b0c0b] hover:border-[#0b0c0b] hover:-translate-y-0.5"
                }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCursorMode("dot");
                  setProjectLayout("grid");
                }}
                aria-pressed={projectLayout === "grid"}
                aria-label="Grid view"
                title="Grid view"
                style={{ animationDelay: "400ms" }}
                className={`v2-stagger-item w-[46px] h-[46px] rounded-[8px] border flex items-center justify-center transition-all duration-200 ${
                  projectLayout === "grid"
                    ? "bg-[#2B2D2B] border-[#2B2D2B] text-white shadow-sm"
                    : "bg-transparent border-[#0b0c0b]/35 text-[#0b0c0b] hover:border-[#0b0c0b] hover:-translate-y-0.5"
                }`}
              >
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3.5" y="3.5" width="7.2" height="7.2" rx="1.2" />
                  <rect x="13.3" y="3.5" width="7.2" height="7.2" rx="1.2" />
                  <rect x="3.5" y="13.3" width="7.2" height="7.2" rx="1.2" />
                  <rect x="13.3" y="13.3" width="7.2" height="7.2" rx="1.2" />
                </svg>
              </button>
            </div>
          </div>

          {/* 1. LIST VIEW（表头：Client | Project Type | Year） */}
          {projectLayout === "list" && (
            <div key={`list-${activeTab}`} className="hidden md:block w-full">
              <div className="grid grid-cols-12 items-center px-4 pb-3.5 border-b border-[#0b0c0b]/35 text-xs sm:text-[13px] font-bold text-[#0b0c0b]">
                <div className="col-span-4 text-center">Client</div>
                <div className="col-span-3 text-center">Project Type</div>
                <div className="col-span-2 text-center">Year</div>
                <div className="col-span-3" aria-hidden="true"></div>
              </div>

              <div className="flex flex-col">
                {filteredProjects.map((project, idx) => {
                  const hasImage = Boolean(project.bgImage);
                  const imgSrc = hasImage ? project.bgImage : COMING_SOON_SQUARE_IMG;

                  const rowCells = (
                    <React.Fragment>
                      <div className="col-span-4 text-center px-2 transition-transform duration-300 ease-out group-hover/prow:-translate-x-1.5">
                        <span className="block font-bold text-sm lg:text-[15px] text-[#0b0c0b] leading-snug">
                          {project.clientName}
                        </span>
                        {project.projectSubName && (
                          <span className="block text-[11.5px] font-medium text-[#0b0c0b]/60 mt-0.5">
                            {project.projectSubName}
                          </span>
                        )}
                      </div>
                      <div className="col-span-3 text-center font-bold text-sm lg:text-[15px] text-[#0b0c0b] px-2 leading-snug transition-opacity duration-300 group-hover/prow:opacity-75">
                        {project.projectType}
                      </div>
                      <div className="col-span-2 text-center font-bold text-sm lg:text-[15px] text-[#0b0c0b] transition-opacity duration-300 group-hover/prow:opacity-75">
                        {project.year}
                      </div>
                      <div className="col-span-3 flex items-center justify-end pr-1">
                        <div
                          className={`relative w-[195px] lg:w-[230px] h-[82px] lg:h-[94px] rounded-md overflow-hidden flex items-center justify-center opacity-0 scale-95 group-hover/prow:opacity-100 group-hover/prow:scale-100 transition-all duration-300 shadow-sm ${
                            hasImage ? "bg-[#d8d7d0]" : "bg-[#dcdbd4] p-2.5"
                          }`}
                        >
                          <img
                            src={imgSrc}
                            alt={project.gridTitle}
                            loading="lazy"
                            decoding="async"
                            className={`w-full h-full ${hasImage ? "object-cover" : "object-contain"}`}
                          />
                        </div>
                      </div>
                    </React.Fragment>
                  );

                  const rowStyle = { animationDelay: `${idx * 60}ms` };

                  if (project.deployed && project.link) {
                    return (
                      <a
                        key={project.id}
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        style={rowStyle}
                        onMouseEnter={() => setCursorMode("view")}
                        onMouseLeave={() => setCursorMode("dot")}
                        className="v2-stagger-item project-cursor-zone group/prow grid grid-cols-12 items-center min-h-[108px] lg:min-h-[118px] px-4 py-3 border-b border-[#0b0c0b]/25 hover:bg-[#d8d7d0]/85 transition-colors duration-200"
                      >
                        {rowCells}
                      </a>
                    );
                  }

                  return (
                    <div
                      key={project.id}
                      tabIndex={0}
                      style={rowStyle}
                      onMouseEnter={() => setCursorMode("soon")}
                      onMouseLeave={() => setCursorMode("dot")}
                      aria-label={`${project.gridTitle} — Deploying Soon`}
                      className="v2-stagger-item project-cursor-zone group/prow grid grid-cols-12 items-center min-h-[108px] lg:min-h-[118px] px-4 py-3 border-b border-[#0b0c0b]/25 hover:bg-[#d8d7d0]/85 transition-colors duration-200 cursor-default"
                    >
                      {rowCells}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. GRID VIEW（桌面端选中 grid 时展示；手机端始终以单列正方形卡片展示） */}
          <div
            key={`grid-${activeTab}-${projectLayout}`}
            className={`${
              projectLayout === "grid" ? "grid" : "grid md:hidden"
            } grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-12`}
          >
            {filteredProjects.map((project, idx) => (
              <ProjectSquareCard
                key={project.id}
                project={project}
                index={idx}
                onCursorModeChange={setCursorMode}
              />
            ))}
          </div>
        </section>

        {/* PART 2：Design CV 视觉与平面设计合集卡片区域（一卡多图，无顶部 Tab Filter） */}
        <section id="design-cv" className="fade-float-in mb-24">
          {/* 标题栏 */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-[#0b0c0b]"></span>
              <h2 className="font-anton text-2xl sm:text-3xl uppercase tracking-wider text-[#0b0c0b]">
                Design CV
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0b0c0b]/10 text-[#0b0c0b] text-xs font-bold">
                {designCollections.length} Collections
              </span>
            </div>
            <p className="font-teachers text-xs sm:text-sm text-[#0b0c0b]/70">
              Click any collection card to browse all designs inside.
            </p>
          </div>

          {/* Design CV 合集卡片网格 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayedCollections.map((col) => {
              const cover = col.coverItem;
              const imageSlides = col.items.filter((it) => it.mediaType === "image");
              const fanSlides = imageSlides.slice(0, 3);

              return (
                <div
                  key={col.id}
                  onClick={() => openCollectionModal(col)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openCollectionModal(col);
                    }
                  }}
                  className="group relative cursor-pointer rounded-2xl border-[1.8px] border-[#0b0c0b]/30 hover:border-[#0b0c0b] bg-[#F8F8F5] overflow-hidden flex flex-col justify-between shadow-[0_10px_26px_-10px_rgba(11,12,11,0.14)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_22px_40px_-12px_rgba(11,12,11,0.26)]"
                >
                  {/* 封面预览画布：多图自动呈现 2~3 张扇形叠卡，Hover 时扇形展开 */}
                  <div
                    className="relative w-full aspect-[4/3] flex items-center justify-center p-4 overflow-hidden border-b border-[#0b0c0b]/15"
                    style={{
                      backgroundColor: "#ECECE6",
                      backgroundImage:
                        "radial-gradient(rgba(11, 12, 11, 0.16) 0.85px, transparent 0.85px)",
                      backgroundSize: "14px 14px"
                    }}
                  >
                    {fanSlides.length >= 3 ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        {/* 左后方扇叶 (第 2 张图) */}
                        <div className="absolute z-10 w-[56%] h-[78%] flex items-center justify-center transition-all duration-500 ease-out -translate-x-8 translate-y-2 -rotate-[11deg] scale-[0.88] group-hover:-translate-x-12 group-hover:translate-y-1.5 group-hover:-rotate-[17deg] group-hover:scale-[0.9]">
                          <img
                            src={fanSlides[1].src}
                            alt={fanSlides[1].title}
                            loading="lazy"
                            decoding="async"
                            className="max-w-full max-h-full object-contain rounded-md bg-white p-1 shadow-[0_8px_18px_rgba(0,0,0,0.18)] ring-1 ring-black/10"
                          />
                        </div>

                        {/* 右后方扇叶 (第 3 张图) */}
                        <div className="absolute z-20 w-[56%] h-[78%] flex items-center justify-center transition-all duration-500 ease-out translate-x-8 translate-y-2 rotate-[11deg] scale-[0.88] group-hover:translate-x-12 group-hover:translate-y-1.5 group-hover:rotate-[17deg] group-hover:scale-[0.9]">
                          <img
                            src={fanSlides[2].src}
                            alt={fanSlides[2].title}
                            loading="lazy"
                            decoding="async"
                            className="max-w-full max-h-full object-contain rounded-md bg-white p-1 shadow-[0_8px_18px_rgba(0,0,0,0.18)] ring-1 ring-black/10"
                          />
                        </div>

                        {/* 正中央主封面 (第 1 张图) */}
                        <div className="relative z-30 w-[64%] h-[86%] flex items-center justify-center transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.05]">
                          <img
                            src={fanSlides[0].src}
                            alt={col.title}
                            loading="lazy"
                            decoding="async"
                            className="max-w-full max-h-full object-contain rounded-md bg-white p-1 shadow-[0_12px_26px_rgba(0,0,0,0.24)] ring-1 ring-black/15"
                          />
                        </div>
                      </div>
                    ) : fanSlides.length === 2 ? (
                      <div className="relative w-full h-full flex items-center justify-center">
                        {/* 后方叠卡 (第 2 张图) */}
                        <div className="absolute z-10 w-[60%] h-[82%] flex items-center justify-center transition-all duration-500 ease-out -translate-x-5 translate-y-1.5 -rotate-[9deg] scale-[0.92] group-hover:-translate-x-8 group-hover:-rotate-[14deg]">
                          <img
                            src={fanSlides[1].src}
                            alt={fanSlides[1].title}
                            loading="lazy"
                            decoding="async"
                            className="max-w-full max-h-full object-contain rounded-md bg-white p-1 shadow-[0_8px_18px_rgba(0,0,0,0.18)] ring-1 ring-black/10"
                          />
                        </div>

                        {/* 前方主卡 (第 1 张图) */}
                        <div className="relative z-20 w-[64%] h-[86%] flex items-center justify-center transition-all duration-500 ease-out translate-x-3 rotate-[3deg] group-hover:translate-x-5 group-hover:rotate-[5deg] group-hover:scale-[1.04]">
                          <img
                            src={fanSlides[0].src}
                            alt={col.title}
                            loading="lazy"
                            decoding="async"
                            className="max-w-full max-h-full object-contain rounded-md bg-white p-1 shadow-[0_12px_26px_rgba(0,0,0,0.24)] ring-1 ring-black/15"
                          />
                        </div>
                      </div>
                    ) : (
                      /* 单文件卡片（如单个横幅或单个 UI/UX PDF 原型） */
                      <React.Fragment>
                        {cover && cover.mediaType === "image" && (
                          <img
                            src={cover.src}
                            alt={col.title}
                            loading="lazy"
                            decoding="async"
                            className="max-w-full max-h-full object-contain rounded-md bg-white p-1 shadow-md ring-1 ring-black/10 transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        )}

                        {cover && cover.mediaType === "video" && (
                          <video
                            src={cover.src}
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
                          />
                        )}

                        {cover && cover.mediaType === "pdf" && (
                          <div className="w-full h-full rounded-xl bg-[#141614] text-[#e3e3df] flex flex-col items-center justify-center p-5 text-center gap-2.5 shadow-inner">
                            <svg className="w-10 h-10 text-[#e3e3df]/90 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                              <polyline points="14 2 14 8 20 8"></polyline>
                              <line x1="16" y1="13" x2="8" y2="13"></line>
                              <line x1="16" y1="17" x2="8" y2="17"></line>
                            </svg>
                            <span className="text-[11px] font-bold uppercase tracking-widest text-white/80">
                              Click to Preview PDF
                            </span>
                          </div>
                        )}
                      </React.Fragment>
                    )}

                    {/* 右上角收录张数角标 */}
                    <span className="absolute top-2.5 right-2.5 z-40 px-2.5 py-1 rounded-full bg-[#0b0c0b]/90 text-[#F8F8F5] text-[10px] font-bold tracking-wide inline-flex items-center gap-1.5 shadow-md">
                      <svg className="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                        <polyline points="2 17 12 22 22 17"></polyline>
                        <polyline points="2 12 12 17 22 12"></polyline>
                      </svg>
                      <span>
                        {col.count} {col.count === 1 ? (cover && cover.mediaType === "pdf" ? "PDF" : "Design") : "Designs"}
                      </span>
                    </span>
                  </div>

                  {/* 底部纯白高对比信息栏：保留 Category 标签 + 合集卡标题 */}
                  <div className="p-4 flex items-center justify-between gap-3 bg-[#FFFFFF]">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#6D736B] truncate mb-0.5">
                        {col.category}
                      </span>
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#0b0c0b] leading-snug line-clamp-2" title={col.title}>
                        {col.title}
                      </h3>
                    </div>

                    <span className="w-8 h-8 rounded-full border border-[#0b0c0b]/25 bg-[#F4F4F0] flex items-center justify-center shrink-0 text-[#0b0c0b] group-hover:bg-[#0b0c0b] group-hover:text-[#FFFFFF] group-hover:border-[#0b0c0b] transition-colors">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 展开 / 收起更多合集按钮 */}
          {shouldShowMoreDesigns && (
            <div className="flex justify-center mt-12">
              <button
                onClick={() => setIsDesignExpanded(!isDesignExpanded)}
                className="px-8 py-3 rounded-full border-[1.8px] border-[#0b0c0b] bg-transparent text-[#0b0c0b] hover:bg-[#0b0c0b] hover:text-[#e3e3df] text-xs font-bold uppercase tracking-wider transition-all duration-300 inline-flex items-center gap-2 group shadow-sm active:scale-95"
              >
                <span>
                  {isDesignExpanded
                    ? "Show Less Collections"
                    : `View More Collections (${designCollections.length - DESIGN_INITIAL_COUNT} More)`}
                </span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    isDesignExpanded ? "rotate-180" : "group-hover:translate-y-0.5"
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
            </div>
          )}
        </section>

        {/* PART 3：Tools & Technologies 区域 */}
        <section className="fade-float-in mb-12">
          
          {/* 标题栏与 Switch 开关 */}
          <div className="flex items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-[#0b0c0b]"></span>
              {/* 大号字体 */}
              <h2 className="font-anton text-2xl sm:text-3xl uppercase tracking-wider text-[#0b0c0b]">
                Tools & Technologies
              </h2>
            </div>

            <div className="inline-flex items-center bg-[#deded9] border-[1.8px] border-[#0b0c0b]/30 rounded-full p-1 shadow-sm">
              <button
                onClick={() => setViewMode("marquee")}
                className={`flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                  viewMode === "marquee"
                    ? "bg-[#0b0c0b] text-[#e3e3df] shadow-sm"
                    : "text-[#0b0c0b]/70 hover:text-[#0b0c0b]"
                }`}
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"/>
                </svg>
                <span>Flow</span>
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-[#0b0c0b] text-[#e3e3df] shadow-sm"
                    : "text-[#0b0c0b]/70 hover:text-[#0b0c0b]"
                }`}
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>
                </svg>
                <span>Grid</span>
              </button>
            </div>
          </div>

          {/* 模式 A：Flow 三行跑马灯 */}
          {viewMode === "marquee" ? (
            <div className="w-screen relative left-1/2 -translate-x-1/2 overflow-hidden mask-gradient-full py-3 space-y-4">
              <div className="animate-marquee-left">
                {row1.concat(row1).concat(row1).map((item, idx) => (
                  <FlowToolCard key={`r1-${idx}`} item={item} />
                ))}
              </div>

              <div className="animate-marquee-right">
                {row2.concat(row2).concat(row2).map((item, idx) => (
                  <FlowToolCard key={`r2-${idx}`} item={item} />
                ))}
              </div>

              <div className="animate-marquee-left-fast">
                {row3.concat(row3).concat(row3).map((item, idx) => (
                  <FlowToolCard key={`r3-${idx}`} item={item} />
                ))}
              </div>
            </div>
          ) : (
            /* 模式 B：线框准星网格系统 (Blueprint Grid System) */
            <div className="w-full rounded-3xl border-t border-l border-[#0b0c0b]/20 bg-[#deded9]/40 overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {tools.map((item, idx) => (
                  <BlueprintToolItem key={`grid-${idx}`} item={item} />
                ))}
              </div>
            </div>
          )}
        </section>

      </main>

      {/* 底部版权 */}
      <footer className="w-full px-6 sm:px-12 md:px-16 py-4 border-t border-[#0b0c0b]/10 flex justify-between items-center text-xs font-sans font-medium text-[#0b0c0b]/50 shrink-0 mt-16">
        <span>2026 © Ooi Yun Pei</span>
        <span>Say Hello!</span>
      </footer>

      {/* Design CV 合集卡专属黑色遮罩弹窗：支持 Single（一个一个切换）与无框极简 Grid（仅图片 + 下方数字） */}
      {activeCollection && currentModalSlide && (
        <div
          onClick={closeCollectionModal}
          className="fixed inset-0 z-[10050] bg-black/85 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 select-none"
          style={{ backgroundColor: "rgba(10, 11, 10, 0.9)" }}
        >
          {/* 顶部工具栏：保留 题目 + 设计图名字 + (当前张/总张数) + Single/Grid 切换 + 关闭按钮 */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4 text-white shrink-0"
          >
            <div className="min-w-0">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-white/60 block truncate">
                {activeCollection.title} ({activeSlideIndex + 1} / {activeCollection.items.length})
              </span>
              <h3 className="text-sm sm:text-lg font-bold truncate">
                {modalDisplayMode === "grid"
                  ? `${activeCollection.title} — All ${activeCollection.items.length} Designs`
                  : currentModalSlide.title}
              </h3>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {/* 替换原 Open Original：Single（一个一个展示） / Grid（网格展示）切换开关 */}
              {activeCollection.items.length > 1 && (
                <div className="inline-flex items-center rounded-full bg-white/15 border border-white/20 p-1">
                  <button
                    type="button"
                    onClick={() => setModalDisplayMode("single")}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all duration-200 ${
                      modalDisplayMode === "single"
                        ? "bg-white text-[#0b0c0b] shadow-sm"
                        : "text-white/75 hover:text-white"
                    }`}
                    aria-label="Single view"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="4" width="16" height="16" rx="2" />
                    </svg>
                    <span>Single</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalDisplayMode("grid")}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all duration-200 ${
                      modalDisplayMode === "grid"
                        ? "bg-white text-[#0b0c0b] shadow-sm"
                        : "text-white/75 hover:text-white"
                    }`}
                    aria-label="Grid view"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" />
                    </svg>
                    <span>Grid</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={closeCollectionModal}
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white hover:text-[#0b0c0b] text-white flex items-center justify-center transition-colors"
                aria-label="Close preview"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>

          {/* 中央展示区：Single（单张切换） 或 Grid（卡内全部作品网格） */}
          {modalDisplayMode === "single" ? (
            <div className="relative flex-1 w-full max-w-6xl mx-auto my-4 flex items-center justify-center overflow-hidden">
              {activeCollection.items.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlideIndex(
                      (activeSlideIndex - 1 + activeCollection.items.length) %
                        activeCollection.items.length
                    );
                  }}
                  className="absolute left-1 sm:left-3 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white hover:text-[#0b0c0b] text-white flex items-center justify-center transition-colors shadow-lg"
                  aria-label="Previous design in collection"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>
              )}

              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full h-full flex items-center justify-center px-10 sm:px-16"
              >
                {currentModalSlide.mediaType === "image" && (
                  <img
                    src={currentModalSlide.src}
                    alt={currentModalSlide.title}
                    className="max-w-full max-h-[76vh] object-contain rounded-lg shadow-2xl"
                  />
                )}

                {currentModalSlide.mediaType === "video" && (
                  <video
                    key={currentModalSlide.src}
                    src={currentModalSlide.src}
                    controls
                    autoPlay
                    playsInline
                    className="max-w-full max-h-[76vh] rounded-xl shadow-2xl bg-black"
                  />
                )}

                {currentModalSlide.mediaType === "pdf" && (
                  <iframe
                    src={currentModalSlide.src}
                    title={currentModalSlide.title}
                    className="w-full h-[76vh] rounded-xl bg-white shadow-2xl border-0"
                  />
                )}
              </div>

              {activeCollection.items.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlideIndex(
                      (activeSlideIndex + 1) % activeCollection.items.length
                    );
                  }}
                  className="absolute right-1 sm:right-3 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 hover:bg-white hover:text-[#0b0c0b] text-white flex items-center justify-center transition-colors shadow-lg"
                  aria-label="Next design in collection"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              )}
            </div>
          ) : (
            /* 无外框极简 Grid 视图：只展示图片本身，正下方只保留简短数字 (1, 2, 3...) */
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex-1 w-full max-w-6xl mx-auto my-4 overflow-y-auto px-2"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8 py-3">
                {activeCollection.items.map((slide, sIdx) => {
                  const isCurrent = sIdx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        setActiveSlideIndex(sIdx);
                        setModalDisplayMode("single");
                      }}
                      className="group/tile flex flex-col items-center justify-end bg-transparent border-0 p-0 cursor-pointer focus:outline-none"
                      title={slide.title}
                    >
                      <div className="w-full h-44 sm:h-52 flex items-center justify-center">
                        {slide.mediaType === "image" && (
                          <img
                            src={slide.src}
                            alt={slide.title}
                            loading="lazy"
                            className="max-w-full max-h-full object-contain rounded-md shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out group-hover/tile:scale-105"
                          />
                        )}
                        {slide.mediaType === "video" && (
                          <video
                            src={slide.src}
                            muted
                            playsInline
                            preload="metadata"
                            className="max-w-full max-h-full object-contain rounded-md shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out group-hover/tile:scale-105"
                          />
                        )}
                        {slide.mediaType === "pdf" && (
                          <div className="px-5 py-8 rounded-lg bg-white/10 text-white/85 text-xs font-bold uppercase tracking-wider">
                            PDF
                          </div>
                        )}
                      </div>

                      <span
                        className={`mt-2.5 text-xs font-bold tracking-wider transition-colors ${
                          isCurrent
                            ? "text-white underline underline-offset-4"
                            : "text-white/55 group-hover/tile:text-white"
                        }`}
                      >
                        {sIdx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="text-center text-[11px] text-white/45 shrink-0">
            {modalDisplayMode === "grid"
              ? "Click any design thumbnail to inspect it in Single view • Press Esc to close"
              : "Use Left / Right arrow keys to switch designs in this card • Press Esc to close"}
          </div>
        </div>
      )}

    </div>
  );
}

window.ProjectsPage = ProjectsPage;