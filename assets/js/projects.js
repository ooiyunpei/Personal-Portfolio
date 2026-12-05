/**
 * Ooi Yun Pei — Projects Page Data & Interactions (assets/js/projects.js)
 * Supports:
 * - Category Filtering: ALL WORKS / Website Projects / College Projects
 * - View Switching: List View (Table) <-> Grid View (2-Col 1:1 Square Cards)
 * - Missing Image Fallback: Centers `Coming Soon-Transparent.webp` inside a square
 * - Undeployed Hover State: Orange "View" -> White-BG Orange-Text "Deploying soon"
 */

(function () {
  "use strict";

  const COMING_SOON_IMG = "images/Projects/cards_bg/Coming Soon-Transparent.webp";

  const PROJECTS = [
    {
      id: "portfolio",
      gridTitle: "Personal Portfolio",
      listProjectHtml: "Personal Portfolio",
      listClientHtml: "Ooi Yun Pei",
      gridMetaLabel: "Personal Projects",
      category: "personal",
      year: "2026",
      image: "images/Projects/cards_bg/Me1.png",
      deployed: true,
      url: "https://yunpeiooi.my"
    },
    {
      id: "stepcare",
      gridTitle: "StepCare",
      listProjectHtml: "StepCare",
      listClientHtml: "Coventry University",
      gridMetaLabel: "College Projects",
      category: "college",
      year: "2026",
      image: "images/Projects/cards_bg/StepCare.png",
      deployed: true,
      url: "https://github.com/Sxmen07/StepCare"
    },
    {
      id: "unitrack",
      gridTitle: "UniTrack",
      listProjectHtml: "UniTrack",
      listClientHtml: "Coventry University",
      gridMetaLabel: "College Projects",
      category: "college",
      year: "2026",
      image: null, // Uses Coming Soon-Transparent.webp centered in square
      deployed: false,
      url: null
    },
    {
      id: "food-ordering",
      gridTitle: "Food Ordering System",
      listProjectHtml: "Food Ordering System",
      listClientHtml: "INTI International College Penang",
      gridMetaLabel: "College Projects",
      category: "college",
      year: "2025",
      image: "images/Projects/cards_bg/Burger1.png",
      deployed: false,
      url: null
    },
    {
      id: "presmat",
      gridTitle: "Presgrave &amp; Matthews",
      listProjectHtml: "Website Development",
      listClientHtml: "Presgrave &amp; Matthews",
      gridMetaLabel: "Website Development",
      category: "client",
      year: "2025",
      image: "images/Projects/cards_bg/Presmat1.png",
      deployed: true,
      url: "https://presmat.com"
    },
    {
      id: "genesis-tech",
      gridTitle: "Genesis Tech Solutions",
      listProjectHtml: "Website Revamp",
      listClientHtml: "Genesis Tech Solution",
      gridMetaLabel: "Website Revamp",
      category: "client",
      year: "2025",
      image: "images/Projects/cards_bg/G.png",
      deployed: true,
      url: "https://genesistech.com.my"
    }
  ];

  const listBody = document.getElementById("projectsListBody");
  const gridContainer = document.getElementById("projectsGridView");
  const listViewWrap = document.getElementById("projectsListView");
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const viewButtons = Array.from(document.querySelectorAll(".view-btn[data-view]"));

  let currentFilter = "all";
  let currentView = "list";

  const getFilteredProjects = () =>
    currentFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === currentFilter);

  /* Floating orb for List View rows */
  const listOrb = document.createElement("div");
  listOrb.className = "list-floating-orb";
  listOrb.setAttribute("aria-hidden", "true");
  listOrb.textContent = "View";
  document.body.appendChild(listOrb);
  let listMorphTimer = null;

  /* Render List View Rows */
  const renderListRows = (items) => {
    if (!listBody) return;

    listBody.innerHTML = items
      .map((item, idx) => {
        const hasImage = Boolean(item.image);
        const imgSrc = hasImage ? item.image : COMING_SOON_IMG;
        const imgAlt = hasImage
          ? `${item.gridTitle.replace("&amp;", "&")} preview`
          : `${item.gridTitle} coming soon`;

        const previewClass = hasImage
          ? "list-preview-box"
          : "list-preview-box list-preview-box--coming-soon";

        const rowInner = `
          <div class="list-cell list-cell--project">${item.listProjectHtml}</div>
          <div class="list-cell list-cell--meta">${item.listClientHtml}</div>
          <div class="list-cell list-cell--meta">${item.year}</div>
          <div class="list-cell list-cell--preview">
            <div class="${previewClass}">
              <img src="${imgSrc}" alt="${imgAlt}" loading="lazy" decoding="async" />
            </div>
          </div>
        `;

        if (item.deployed && item.url) {
          return `
            <a
              class="list-row"
              style="--row-idx: ${idx}"
              data-deployed="true"
              href="${item.url}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open ${item.gridTitle}"
            >
              ${rowInner}
            </a>
          `;
        }

        return `
          <div
            class="list-row list-row--undeployed"
            style="--row-idx: ${idx}"
            data-deployed="false"
            tabindex="0"
            aria-label="${item.gridTitle} — Deploying soon"
          >
            ${rowInner}
          </div>
        `;
      })
      .join("");

    wireListRowHoverOrbs();
  };

  /* Wire List View row hover orb ("View" -> "Deploying soon" on undeployed rows) */
  const wireListRowHoverOrbs = () => {
    if (!listBody) return;
    const rows = Array.from(listBody.querySelectorAll(".list-row"));

    rows.forEach((row) => {
      const isDeployed = row.dataset.deployed === "true";

      row.addEventListener("mouseenter", (e) => {
        if (window.innerWidth <= 860) return;
        document.body.classList.add("is-card-orb-active");
        listOrb.style.setProperty("--lx", `${e.clientX}px`);
        listOrb.style.setProperty("--ly", `${e.clientY}px`);
        listOrb.classList.remove("is-soon-flipped");
        listOrb.textContent = "View";
        listOrb.classList.add("is-visible");

        clearTimeout(listMorphTimer);
        if (!isDeployed) {
          listMorphTimer = setTimeout(() => {
            listOrb.classList.add("is-soon-flipped");
            listOrb.textContent = "Deploying soon";
          }, 130);
        }
      });

      row.addEventListener(
        "mousemove",
        (e) => {
          if (window.innerWidth <= 860) return;
          listOrb.style.setProperty("--lx", `${e.clientX}px`);
          listOrb.style.setProperty("--ly", `${e.clientY}px`);
        },
        { passive: true }
      );

      row.addEventListener("mouseleave", () => {
        document.body.classList.remove("is-card-orb-active");
        clearTimeout(listMorphTimer);
        listOrb.classList.remove("is-visible", "is-soon-flipped");
      });
    });
  };

  /* Render Grid View 1:1 Square Cards */
  const renderGridCards = (items) => {
    if (!gridContainer) return;

    gridContainer.innerHTML = items
      .map((item, idx) => {
        const hasImage = Boolean(item.image);
        const imgSrc = hasImage ? item.image : COMING_SOON_IMG;
        const imgAlt = hasImage
          ? `${item.gridTitle.replace("&amp;", "&")} showcase`
          : `${item.gridTitle} — Coming Soon`;

        const mediaClasses = [
          "grid-card__media",
          !hasImage ? "grid-card__media--coming-soon" : "",
          !item.deployed ? "grid-card__media--undeployed" : ""
        ]
          .filter(Boolean)
          .join(" ");

        const imgClass = hasImage
          ? "grid-card__img"
          : "grid-card__img grid-card__img--coming-soon";

        const orbDefaultLabel = "View";
        const orbHoverAttr = item.deployed ? "View" : "Deploying soon";

        const mediaHtml = `
          <div class="${mediaClasses}" data-deployed="${item.deployed}">
            <img
              src="${imgSrc}"
              alt="${imgAlt}"
              class="${imgClass}"
              loading="lazy"
              decoding="async"
            />
            <span
              class="card-hover-Orb"
              data-default-text="${orbDefaultLabel}"
              data-hover-text="${orbHoverAttr}"
              aria-hidden="true"
            >${orbDefaultLabel}</span>
          </div>
        `;

        const actionWrapper =
          item.deployed && item.url
            ? `<a
                class="grid-card__link"
                href="${item.url}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View ${item.gridTitle}"
              >${mediaHtml}</a>`
            : `<div
                class="grid-card__link grid-card__link--undeployed"
                tabindex="0"
                role="group"
                aria-label="${item.gridTitle} — Deploying soon"
              >${mediaHtml}</div>`;

        return `
          <article class="grid-card" data-category="${item.category}" style="--card-idx: ${idx}">
            ${actionWrapper}
            <h2 class="grid-card__title">${item.gridTitle}</h2>
            <div class="grid-card__divider" aria-hidden="true"></div>
            <div class="grid-card__meta">
              <span>${item.gridMetaLabel}</span>
              <span>${item.year}</span>
            </div>
          </article>
        `;
      })
      .join("");

    wireGridCardHoverOrbs();
  };

  /* Cursor-following orb inside Grid View square cards + View -> Deploying soon morph */
  const wireGridCardHoverOrbs = () => {
    if (!gridContainer) return;
    const mediaBoxes = Array.from(gridContainer.querySelectorAll(".grid-card__media"));

    mediaBoxes.forEach((box) => {
      const orb = box.querySelector(".card-hover-Orb");
      if (!orb) return;

      const isDeployed = box.dataset.deployed === "true";
      let morphTimer = null;

      box.addEventListener("mouseenter", () => {
        document.body.classList.add("is-card-orb-active");

        if (!isDeployed) {
          // Starts briefly as orange "View" then flips cleanly into white-BG orange-text "Deploying soon"
          orb.classList.remove("is-soon-flipped");
          orb.textContent = orb.dataset.defaultText || "View";
          clearTimeout(morphTimer);
          morphTimer = setTimeout(() => {
            orb.classList.add("is-soon-flipped");
            orb.textContent = orb.dataset.hoverText || "Deploying soon";
          }, 130);
        } else {
          orb.textContent = "View";
        }
      });

      box.addEventListener(
        "mousemove",
        (e) => {
          const rect = box.getBoundingClientRect();
          const pad = 58;
          const x = Math.max(pad, Math.min(rect.width - pad, e.clientX - rect.left));
          const y = Math.max(pad, Math.min(rect.height - pad, e.clientY - rect.top));
          orb.style.left = `${x.toFixed(1)}px`;
          orb.style.top = `${y.toFixed(1)}px`;
        },
        { passive: true }
      );

      box.addEventListener("mouseleave", () => {
        document.body.classList.remove("is-card-orb-active");
        clearTimeout(morphTimer);
        if (!isDeployed) {
          orb.classList.remove("is-soon-flipped");
          orb.textContent = orb.dataset.defaultText || "View";
        }
      });
    });

    /* Keyboard focus accessibility for undeployed cards */
    const undeployedLinks = Array.from(
      gridContainer.querySelectorAll(".grid-card__link--undeployed")
    );
    undeployedLinks.forEach((el) => {
      const orb = el.querySelector(".card-hover-Orb");
      if (!orb) return;
      el.addEventListener("focus", () => {
        orb.style.left = "50%";
        orb.style.top = "50%";
        orb.classList.add("is-soon-flipped");
        orb.textContent = orb.dataset.hoverText || "Deploying soon";
      });
      el.addEventListener("blur", () => {
        orb.classList.remove("is-soon-flipped");
        orb.textContent = orb.dataset.defaultText || "View";
      });
    });
  };

  const resetHoverOrbs = () => {
    clearTimeout(listMorphTimer);
    listOrb.classList.remove("is-visible", "is-soon-flipped");
    document.body.classList.remove("is-card-orb-active");
  };

  const renderAll = () => {
    resetHoverOrbs();
    const filtered = getFilteredProjects();
    renderListRows(filtered);
    renderGridCards(filtered);
  };

  /* Wire Category Filter Tabs */
  filterButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
        b.setAttribute("tabindex", active ? "0" : "-1");
      });
      renderAll();
    });

    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const next = filterButtons[(idx + dir + filterButtons.length) % filterButtons.length];
        next.focus();
        next.click();
      }
    });
  });

  /* Wire List / Grid View Toggle Buttons */
  const applyViewMode = (mode) => {
    resetHoverOrbs();
    currentView = mode;
    viewButtons.forEach((btn) => {
      const active = btn.dataset.view === mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (listViewWrap && gridContainer) {
      listViewWrap.classList.toggle("is-view-hidden", mode !== "list");
      gridContainer.classList.toggle("is-view-hidden", mode !== "grid");
    }
  };

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyViewMode(btn.dataset.view || "list");
    });
  });

  renderAll();
  applyViewMode(currentView);
})();
