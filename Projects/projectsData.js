// Projects/projectsData.js
window.projectCategories = [
  { id: "all", label: "All Works" },
  { id: "client", label: "Client Projects" },
  { id: "college", label: "College Projects" },
  { id: "personal", label: "Personal Projects" }
];

window.projectsList = [
  {
    id: "portfolio",
    type: "personal",
    listClient: "Ooi Yun Pei",
    listProjectType: "Personal Portfolio",
    gridTitle: "Personal Portfolio",
    gridMeta: "Personal Portfolio",
    year: "2026",
    bgImage: "images/Projects/cards_bg/Me1.png",
    link: "https://yunpeiooi.my",
    deployed: true
  },
  {
    id: "stepcare",
    type: "college",
    listClient: "StepCare",
    listProjectType: "Healthcare Web App",
    gridTitle: "StepCare",
    gridMeta: "Healthcare Web App",
    year: "2026",
    bgImage: "images/Projects/cards_bg/StepCare.png",
    link: "https://github.com/Sxmen07/StepCare",
    deployed: true
  },
  {
    id: "unitrack",
    type: "college",
    listClient: "UniTrack",
    listProjectType: "Academic Web Platform",
    gridTitle: "UniTrack",
    gridMeta: "Academic Web Platform",
    year: "2026",
    bgImage: null,
    link: null,
    deployed: false
  },
  {
    id: "cheezburg",
    type: "college",
    listClient: "CheezBurg",
    listProjectType: "Food Ordering Web App",
    gridTitle: "CheezBurg",
    gridMeta: "Food Ordering Web App",
    year: "2025",
    bgImage: "images/Projects/cards_bg/Burger1.png",
    link: null,
    deployed: false
  },
  {
    id: "presmat",
    type: "client",
    listClient: "Presgrave & Matthews",
    listProjectType: "Website Development",
    gridTitle: "Presgrave & Matthews",
    gridMeta: "Website Development",
    year: "2025",
    bgImage: "images/Projects/cards_bg/Presmat1.png",
    link: "https://presmat.com",
    deployed: true
  },
  {
    id: "genesis-tech",
    type: "client",
    listClient: "Genesis Tech Solutions",
    listProjectType: "Website Revamp",
    gridTitle: "Genesis Tech Solutions",
    gridMeta: "Website Revamp",
    year: "2025",
    bgImage: "images/Projects/cards_bg/G.png",
    link: "https://genesistech.com.my",
    deployed: true
  },
  {
    id: "laser-tag",
    type: "personal",
    listClient: "Laser Tag",
    listProjectType: "Roblox Experience",
    gridTitle: "Laser Tag",
    gridMeta: "Roblox Experience",
    year: "2025",
    bgImage: "images/Projects/cards_bg/LaserTag.png",
    link: "https://www.roblox.com/games/2496924882/Laser-Tag",
    deployed: true
  }
];

// Work in progress right now section data
window.ongoingProjects = [
  {
    id: "heng-ee-scouts",
    name: "Heng Ee Scouts",
    projectType: "Website Revamp",
    progress: 80,
    eta: "Ships Jan 2027"
  },
  {
    id: "anonymous-designer",
    name: "Anonymous Designer",
    projectType: "Personal Portfolio",
    progress: 20,
    eta: "Ships Feb 2027"
  }
];
