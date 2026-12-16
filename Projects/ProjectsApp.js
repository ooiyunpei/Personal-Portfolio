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
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center text-center px-2.5 select-none ${visible ? "opacity-100" : "opacity-0"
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
      className={`project-cursor-zone relative w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center ${hasImage
        ? "bg-[#d8d7d0]"
        : "bg-[#dcdbd4] border border-[#0b0c0b]/10 p-[16%]"
        }`}
    >
      <img
        src={imgSrc}
        alt={project.gridTitle}
        loading="lazy"
        decoding="async"
        className={`w-full h-full transition-transform duration-500 ease-out group-hover/gcard:scale-[1.03] ${hasImage ? "object-cover" : "object-contain"
          }`}
      />
    </div>
  );

  return (
    <article
      className="v2-stagger-item group/gcard flex flex-col"
      style={{ animationDelay: `${80 + index * 75}ms` }}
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

      <h2 className="mt-5 text-[22px] sm:text-[26px] md:text-[28px] font-normal tracking-[-0.022em] text-[#0b0c0b]">
        {project.gridTitle}
      </h2>
      <div className="my-3.5 h-px w-full bg-[#0b0c0b]/15" aria-hidden="true" />
      <div className="flex items-center justify-between text-sm sm:text-[15px] font-normal text-[#262626]">
        <span>{project.gridMeta}</span>
        <span>{project.year}</span>
      </div>
    </article>
  );
}

function ProjectsPage() {
  // 顶部 Projects 筛选分类、最多 8 个展开控制与 List / Grid 视图状态 + V2 自定义鼠标状态
  const [activeTab, setActiveTab] = useState("all");
  const [isTopProjectsExpanded, setIsTopProjectsExpanded] = useState(false);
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

  const allProjects = window.projectsList || [];
  const ongoingList = window.ongoingProjects || [];
  const categories = window.projectCategories || [
    { id: "all", label: "All Works" }
  ];
  const designCollections = window.designCvCollections || [];

  const DESIGN_INITIAL_COUNT = 5;
  const shouldShowMoreDesigns = designCollections.length > DESIGN_INITIAL_COUNT;
  const displayedCollections = shouldShowMoreDesigns && !isDesignExpanded
    ? designCollections.slice(0, DESIGN_INITIAL_COUNT)
    : designCollections;

  const openCollectionModal = (collection) => {
    setActiveCollection(collection);
    setActiveSlideIndex(0);
    // 多图合集默认先展示 Grid view，用户点击想看的图片再切到 Single view；单文件（如单个 PDF）直接打开预览
    setModalDisplayMode(collection.items.length > 1 ? "grid" : "single");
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

  // 1. 按 Category 筛选顶部项目列表，最多默认展示 8 个，超出才出现 View More
  const PROJECTS_MAX_INITIAL = 8;
  const filteredProjects = activeTab === "all"
    ? allProjects
    : allProjects.filter((p) => p.type === activeTab);
  const shouldShowMoreTopProjects = filteredProjects.length > PROJECTS_MAX_INITIAL;
  const displayedTopProjects = shouldShowMoreTopProjects && !isTopProjectsExpanded
    ? filteredProjects.slice(0, PROJECTS_MAX_INITIAL)
    : filteredProjects;

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-between bg-[#e3e3df] text-[#0b0c0b] font-sans select-none overflow-x-hidden">
      {/* V2 风格零延迟变形鼠标圆点 */}
      <ProjectsCustomCursor cursorMode={cursorMode} />

      {/* 全站共享毛玻璃悬浮菜单 */}
      {window.TopBar ? <window.TopBar /> : null}

      {/* 主页面内容：整体往外扩 (max-w-[1400px])，Tab filter 仍保持原本 1220px 宽度位置 */}
      <main className="w-full flex-1 max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-12 pt-28 sm:pt-32 md:pt-36 pb-10 md:pb-14">
        {/* 顶部居中 Hero 标题区 */}
        <div className="md:px-12 lg:px-16 text-center mb-12 sm:mb-16 md:mb-20">
          <div className="wipe-mask">
            <h1 className="wipe-title font-anton text-6xl sm:text-7xl md:text-8xl lg:text-[98px] tracking-tight uppercase leading-none text-[#0b0c0b]">
              PROJECTS
            </h1>
          </div>
          <p
            className="fade-float-in mt-3 sm:mt-3.5 font-sans text-sm sm:text-base md:text-[17px] font-medium tracking-[-0.01em] text-[#0b0c0b]/70"
            style={{ animationDelay: "110ms" }}
          >
            Work I’ve completed
          </p>
        </div>

        {/* PART 1：Projects 区域 */}
        <section className="fade-float-in mb-24 md:mb-28">
          {/* 顶部筛选栏 + 右侧 List/Grid 视图切换器 */}
          <div className="w-full max-w-[1124px] mx-auto md:px-12 lg:px-16 flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-12">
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
                      setIsTopProjectsExpanded(false);
                    }}
                    style={{ animationDelay: `${120 + idx * 55}ms` }}
                    className={`v2-stagger-item h-[46px] sm:h-[52px] px-5 sm:px-6 min-w-[136px] sm:min-w-[156px] rounded-[14px] text-xs sm:text-[14px] tracking-[-0.01em] transition-all duration-200 ${isActive
                      ? "bg-[#2B2D2B] text-white border border-[#2B2D2B] font-semibold shadow-sm"
                      : "bg-transparent border border-[#0b0c0b]/30 text-[#0b0c0b] font-medium hover:border-[#0b0c0b] hover:-translate-y-0.5"
                      }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* 右侧 List / Grid 视图切换按钮（圆角 14px 与 Top Menu 保持一致） */}
            <div className="hidden md:inline-flex items-center gap-3" role="group" aria-label="Switch project layout">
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
                className={`v2-stagger-item w-[50px] h-[50px] rounded-[14px] border flex items-center justify-center transition-all duration-200 ${projectLayout === "list"
                  ? "bg-[#2B2D2B] border-[#2B2D2B] text-white shadow-sm"
                  : "bg-transparent border-[#0b0c0b]/30 text-[#0b0c0b] hover:border-[#0b0c0b] hover:-translate-y-0.5"
                  }`}
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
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
                className={`v2-stagger-item w-[50px] h-[50px] rounded-[14px] border flex items-center justify-center transition-all duration-200 ${projectLayout === "grid"
                  ? "bg-[#2B2D2B] border-[#2B2D2B] text-white shadow-sm"
                  : "bg-transparent border-[#0b0c0b]/30 text-[#0b0c0b] hover:border-[#0b0c0b] hover:-translate-y-0.5"
                  }`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3.5" y="3.5" width="7.2" height="7.2" rx="1.2" />
                  <rect x="13.3" y="3.5" width="7.2" height="7.2" rx="1.2" />
                  <rect x="3.5" y="13.3" width="7.2" height="7.2" rx="1.2" />
                  <rect x="13.3" y="13.3" width="7.2" height="7.2" rx="1.2" />
                </svg>
              </button>
            </div>
          </div>

          {/* 1. V2 ARCHITECTURAL LIST VIEW：CLIENT | PROJECT TYPE | YEAR，第二/三列向右移，表头与第一行同样带入场动画 */}
          {projectLayout === "list" && (
            <div key={`list-${activeTab}`} className="hidden md:block w-full">
              {/* 表头行（带 v2-stagger-item 入场动画） */}
              <div
                style={{
                  gridTemplateColumns: "1.95fr 1.3fr 0.55fr 0.85fr",
                  animationDelay: "60ms"
                }}
                className="v2-stagger-item grid items-center md:px-12 lg:px-16 pb-5 border-b border-[#0b0c0b]/15 text-[12px] font-medium uppercase tracking-[0.06em] text-[#75746E] text-left"
              >
                <div>CLIENT</div>
                <div>PROJECT TYPE</div>
                <div>YEAR</div>
                <div aria-hidden="true"></div>
              </div>

              <div className="flex flex-col">
                {displayedTopProjects.map((project, idx) => {
                  const hasImage = Boolean(project.bgImage);
                  const imgSrc = hasImage ? project.bgImage : COMING_SOON_SQUARE_IMG;

                  const rowCells = (
                    <React.Fragment>
                      {/* 第一列：CLIENT（大号纤细 Unbold 左对齐，Hover 向左轻移 8px） */}
                      <div className="pr-6 text-left text-[22px] lg:text-[29px] xl:text-[32px] font-normal tracking-[-0.025em] leading-[1.2] text-[#0b0c0b] transition-transform duration-300 ease-out group-hover/prow:-translate-x-2">
                        {project.listClient}
                      </div>

                      {/* 第二列：PROJECT TYPE（按红框位置向右推移，常规字重左对齐） */}
                      <div className="pr-5 text-left text-[15.5px] lg:text-[18px] font-normal text-[#0b0c0b] leading-snug transition-opacity duration-300 group-hover/prow:opacity-70">
                        {project.listProjectType}
                      </div>

                      {/* 第三列：YEAR（按红框位置向右推移，常规字重左对齐） */}
                      <div className="pr-4 text-left text-[15.5px] lg:text-[18px] font-normal text-[#0b0c0b] transition-opacity duration-300 group-hover/prow:opacity-70">
                        {project.year}
                      </div>

                      {/* 第四列：右侧悬浮预览缩略图 */}
                      <div className="flex items-center justify-end">
                        <div
                          className={`relative w-[175px] lg:w-[215px] h-[84px] lg:h-[102px] rounded-md overflow-hidden flex items-center justify-center opacity-0 scale-95 group-hover/prow:opacity-100 group-hover/prow:scale-100 transition-all duration-300 shadow-sm ${hasImage ? "bg-[#d8d7d0]" : "bg-[#dcdbd4] p-2.5"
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

                  const rowStyle = {
                    gridTemplateColumns: "1.95fr 1.3fr 0.55fr 0.85fr",
                    animationDelay: `${125 + idx * 65}ms`
                  };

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
                        className="v2-stagger-item project-cursor-zone group/prow grid items-center min-h-[128px] lg:min-h-[146px] md:px-12 lg:px-16 py-5 border-b border-[#0b0c0b]/15 hover:bg-[#dad9d2]/75 transition-colors duration-200"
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
                      className="v2-stagger-item project-cursor-zone group/prow grid items-center min-h-[128px] lg:min-h-[146px] md:px-12 lg:px-16 py-5 border-b border-[#0b0c0b]/15 hover:bg-[#dad9d2]/75 transition-colors duration-200 cursor-default"
                    >
                      {rowCells}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. GRID VIEW（内缩与上方筛选栏左右边界严格对齐） */}
          <div
            key={`grid-${activeTab}-${projectLayout}`}
            className={`${projectLayout === "grid" ? "grid" : "grid md:hidden"
              } md:px-12 lg:px-16 grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-12 gap-y-12`}
          >
            {displayedTopProjects.map((project, idx) => (
              <ProjectSquareCard
                key={project.id}
                project={project}
                index={idx}
                onCursorModeChange={setCursorMode}
              />
            ))}
          </div>

          {/* 顶部 Projects 超过 8 个时才显示 View More 按钮 */}
          {shouldShowMoreTopProjects && (
            <div className="flex justify-center mt-12">
              <button
                type="button"
                onClick={() => setIsTopProjectsExpanded(!isTopProjectsExpanded)}
                className="px-8 py-3 rounded-full border-[1.8px] border-[#0b0c0b] bg-transparent text-[#0b0c0b] hover:bg-[#0b0c0b] hover:text-[#e3e3df] text-xs font-bold uppercase tracking-wider transition-all duration-300 inline-flex items-center gap-2 group shadow-sm active:scale-95"
              >
                <span>
                  {isTopProjectsExpanded
                    ? "Show Less"
                    : `View More (${filteredProjects.length - PROJECTS_MAX_INITIAL} More)`}
                </span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${isTopProjectsExpanded ? "rotate-180" : "group-hover:translate-y-0.5"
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

        {/* 下方区域统一与上方内缩左右边界对齐 */}
        <div className="md:px-12 lg:px-16">

          {/* PART 2：Work in progress right now.（标题用回原本的无衬线粗体，不用 Anton） */}
          {ongoingList.length > 0 && (
            <section id="work-ongoing" className="fade-float-in mb-24 md:mb-28">
              <h2 className="font-sans text-2xl sm:text-3xl md:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0b0c0b] mb-8 md:mb-10">
                Work in progress
                <br />
                right now.
              </h2>

              <div className="flex flex-col">
                {ongoingList.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-6 py-7 lg:py-9 border-b border-[#0b0c0b]/25"
                  >
                    <div className="md:col-span-3 text-[22px] lg:text-[28px] xl:text-[31px] font-normal tracking-[-0.024em] leading-snug text-[#0b0c0b]">
                      {item.name}
                    </div>

                    <div className="md:col-span-3 text-[15.5px] lg:text-[18px] font-normal text-[#0b0c0b]/85">
                      {item.projectType}
                    </div>

                    <div className="md:col-span-4 w-full max-w-[320px]">
                      <div className="flex items-center justify-between text-xs sm:text-[13.5px] font-medium text-[#0b0c0b]/80 mb-2.5">
                        <span>Progress</span>
                        <span className="font-semibold text-[#0b0c0b]">{item.progress}%</span>
                      </div>
                      <div className="w-full h-[7px] rounded-full bg-[#B7C0B5] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#3E433E] transition-all duration-700 ease-out"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2 md:text-right text-[15.5px] lg:text-[18px] font-normal text-[#0b0c0b]/85 whitespace-nowrap">
                      {item.eta}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* PART 3：Visual Design 横幅合集卡片区域（标题字体与 Work in progress 一致） */}
          <section id="design-cv" className="fade-float-in mb-12">
            {/* 标题行：左 VISUAL DESIGN (Anton) + 右提示语 */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 md:mb-10">
              <h2 className="font-sans text-2xl sm:text-3xl md:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0b0c0b]">
                Visual Design
              </h2>
              <p className="font-sans text-xs sm:text-[13.5px] font-medium text-[#0b0c0b]/80">
                Click any collection cards to browse design inside.
              </p>
            </div>

            {/* 全宽横幅合集卡片堆栈 */}
            <div className="flex flex-col gap-4 sm:gap-5">
              {displayedCollections.map((col) => {
                const cover = col.coverItem;
                const visualSlides = col.items.filter(
                  (it) => it.mediaType === "image" || Boolean(it.thumbSrc)
                );
                const fanSlides = visualSlides.slice(0, 3);
                const theme = col.theme || {
                  bg: "#A4B0A1",
                  ink: "#141614",
                  subInk: "rgba(20, 22, 20, 0.75)"
                };
                const getThumb = (slide) => slide.thumbSrc || slide.src;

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
                style={{ backgroundColor: theme.bg, color: theme.ink }}
                className="group relative w-full rounded-[6px] p-4 sm:p-5 md:px-7 md:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-8 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_38px_-14px_rgba(11,12,11,0.3)]"
              >
                {/* 左侧无背板悬浮扇形作品区（去掉图片后面的浅色方框，直接悬浮在横幅底色上） */}
                <div className="relative w-full sm:w-[235px] md:w-[270px] h-[142px] sm:h-[150px] shrink-0 flex items-center justify-center">
                  {fanSlides.length >= 3 ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      {/* 左扇叶 */}
                      <div className="absolute z-10 w-[56%] h-[82%] flex items-center justify-center transition-all duration-500 ease-out -translate-x-7 translate-y-1.5 -rotate-[10deg] scale-[0.88] group-hover:-translate-x-11 group-hover:translate-y-1 group-hover:-rotate-[16deg] group-hover:scale-[0.9]">
                        <img
                          src={getThumb(fanSlides[1])}
                          alt={fanSlides[1].title}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-full object-contain rounded-[4px] bg-white p-0.5 shadow-[0_8px_20px_rgba(0,0,0,0.28)] ring-1 ring-black/10"
                        />
                      </div>

                      {/* 右扇叶 */}
                      <div className="absolute z-20 w-[56%] h-[82%] flex items-center justify-center transition-all duration-500 ease-out translate-x-7 translate-y-1.5 rotate-[10deg] scale-[0.88] group-hover:translate-x-11 group-hover:translate-y-1 group-hover:rotate-[16deg] group-hover:scale-[0.9]">
                        <img
                          src={getThumb(fanSlides[2])}
                          alt={fanSlides[2].title}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-full object-contain rounded-[4px] bg-white p-0.5 shadow-[0_8px_20px_rgba(0,0,0,0.28)] ring-1 ring-black/10"
                        />
                      </div>

                      {/* 中央主封面 */}
                      <div className="relative z-30 w-[70%] h-[90%] flex items-center justify-center transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.05]">
                        <img
                          src={getThumb(fanSlides[0])}
                          alt={col.title}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-full object-contain rounded-[4px] bg-white p-0.5 shadow-[0_12px_28px_rgba(0,0,0,0.34)] ring-1 ring-black/15"
                        />
                      </div>
                    </div>
                  ) : fanSlides.length === 2 ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <div className="absolute z-10 w-[62%] h-[84%] flex items-center justify-center transition-all duration-500 ease-out -translate-x-5 translate-y-1 -rotate-[9deg] scale-[0.92] group-hover:-translate-x-8 group-hover:-rotate-[14deg]">
                        <img
                          src={getThumb(fanSlides[1])}
                          alt={fanSlides[1].title}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-full object-contain rounded-[4px] bg-white p-0.5 shadow-[0_8px_20px_rgba(0,0,0,0.28)] ring-1 ring-black/10"
                        />
                      </div>

                      <div className="relative z-20 w-[70%] h-[90%] flex items-center justify-center transition-all duration-500 ease-out translate-x-3 rotate-[3deg] group-hover:translate-x-5 group-hover:rotate-[5deg] group-hover:scale-[1.05]">
                        <img
                          src={getThumb(fanSlides[0])}
                          alt={col.title}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-full object-contain rounded-[4px] bg-white p-0.5 shadow-[0_12px_28px_rgba(0,0,0,0.34)] ring-1 ring-black/15"
                        />
                      </div>
                    </div>
                  ) : (
                    /* 单文件卡片（无后方背板，直接展示带立体投影的封面缩略图） */
                    <div className="relative w-full h-full flex items-center justify-center">
                      {cover && (cover.mediaType === "image" || cover.thumbSrc) ? (
                        <img
                          src={cover.thumbSrc || cover.src}
                          alt={col.title}
                          loading="lazy"
                          decoding="async"
                          className="max-w-full max-h-full object-contain rounded-[5px] shadow-[0_12px_28px_rgba(0,0,0,0.32)] ring-1 ring-black/10 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      ) : cover && cover.mediaType === "video" ? (
                        <video
                          src={cover.src}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          className="max-w-full max-h-full object-contain rounded-[5px] shadow-[0_12px_28px_rgba(0,0,0,0.32)]"
                        />
                      ) : null}
                    </div>
                  )}
                </div>

                {/* 中间分类 + 项目标题 */}
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <span
                    style={{ color: theme.subInk }}
                    className="text-xs sm:text-[14px] font-medium tracking-tight mb-1"
                  >
                    {col.category}
                    {col.count > 1 ? ` · ${col.count} Designs` : ""}
                  </span>
                  <h3 className="text-xl sm:text-2xl md:text-[27px] font-normal tracking-[-0.02em] leading-snug">
                    {col.title}
                  </h3>
                </div>

                {/* 右侧斜向右上角大箭头 */}
                <div className="self-end sm:self-center shrink-0 pr-1">
                  <svg
                    aria-hidden="true"
                    className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="6" y1="18" x2="18" y2="6" />
                    <polyline points="8 6 18 6 18 16" />
                  </svg>
                </div>
              </div>
              );
              })}
            </div>

            {/* 展开 / 收起更多合集按钮 */}
            {shouldShowMoreDesigns && (
              <div className="flex justify-center mt-10">
                <button
                  type="button"
                  onClick={() => setIsDesignExpanded(!isDesignExpanded)}
                  className="px-8 py-3 rounded-full border-[1.8px] border-[#0b0c0b] bg-transparent text-[#0b0c0b] hover:bg-[#0b0c0b] hover:text-[#e3e3df] text-xs font-bold uppercase tracking-wider transition-all duration-300 inline-flex items-center gap-2 group shadow-sm active:scale-95"
                >
                  <span>
                    {isDesignExpanded
                      ? "Show Less Collections"
                      : `View More Collections (${designCollections.length - DESIGN_INITIAL_COUNT} More)`}
                  </span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${isDesignExpanded ? "rotate-180" : "group-hover:translate-y-0.5"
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

        </div>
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
                    className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all duration-200 ${modalDisplayMode === "single"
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
                    className={`px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-all duration-200 ${modalDisplayMode === "grid"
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
            /* 无外框极简 Grid 视图（使用 dark-modal-scroll 替换原生白色滚动条） */
            <div
              onClick={(e) => e.stopPropagation()}
              className="dark-modal-scroll flex-1 w-full max-w-6xl mx-auto my-4 overflow-y-auto px-2"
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
                        {(slide.mediaType === "image" || slide.thumbSrc) && (
                          <img
                            src={slide.thumbSrc || slide.src}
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
                        {slide.mediaType === "pdf" && !slide.thumbSrc && (
                          <div className="px-5 py-8 rounded-lg bg-white/10 text-white/85 text-xs font-bold uppercase tracking-wider">
                            PDF
                          </div>
                        )}
                      </div>

                      <span
                        className={`mt-2.5 text-xs font-bold tracking-wider transition-colors ${isCurrent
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