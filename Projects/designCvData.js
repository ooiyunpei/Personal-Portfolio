// Projects/designCvData.js
// Grouped Collection Cards for Design CV (each card holds all designs belonging to that project/series).
(function () {
  function encodeAssetPath(rawPath) {
    return rawPath.split("/").map(encodeURIComponent).join("/");
  }

  function inferType(filePath) {
    const lower = filePath.toLowerCase();
    if (lower.endsWith(".pdf")) return "pdf";
    if (lower.endsWith(".mp4") || lower.endsWith(".webm")) return "video";
    return "image";
  }

  function cleanTitle(filePath) {
    const fileName = filePath.split("/").pop();
    return fileName.replace(/\.(png|jpe?g|webp|pdf|mp4)$/i, "");
  }

  const rawCollections = [
    {
      id: "merdeka-hike-2025",
      category: "Event Branding",
      title: "Merdeka Hike 2025",
      files: [
        "Design_CV/Merdeka Hike 2025/MH25 Poster v1.png",
        "Design_CV/Merdeka Hike 2025/MH25 Poster v2.png",
        "Design_CV/Merdeka Hike 2025/MH25 Banner v1.png",
        "Design_CV/Merdeka Hike 2025/MH25 Banner v2.png",
        "Design_CV/Merdeka Hike 2025/Actual Banner on Merdeka Hike 2025 Event.jpeg"
      ]
    },
    {
      id: "nrc-2026",
      category: "Event Branding",
      title: "National Rover Conference (NRC) 2026",
      files: [
        "Design_CV/National Rover Conference (NRC) 2026/Banner Design 1.png",
        "Design_CV/National Rover Conference (NRC) 2026/Banner Design - Resize.png",
        "Design_CV/National Rover Conference (NRC) 2026/Actual Banner 1.jpeg",
        "Design_CV/National Rover Conference (NRC) 2026/Actual Banner 2.jpeg",
        "Design_CV/National Rover Conference (NRC) 2026/Front Page v1.png",
        "Design_CV/National Rover Conference (NRC) 2026/Front Page v2.png",
        "Design_CV/National Rover Conference (NRC) 2026/Front Page v3.png",
        "Design_CV/National Rover Conference (NRC) 2026/Front Page v4.png",
        "Design_CV/National Rover Conference (NRC) 2026/Front Page v5.png",
        "Design_CV/National Rover Conference (NRC) 2026/Last Page v1.png",
        "Design_CV/National Rover Conference (NRC) 2026/Last Page v2.png",
        "Design_CV/National Rover Conference (NRC) 2026/Last Page v3.png",
        "Design_CV/National Rover Conference (NRC) 2026/Last Page v4.png",
        "Design_CV/National Rover Conference (NRC) 2026/Last Page v5.png",
        "Design_CV/National Rover Conference (NRC) 2026/Last Page v6.png"
      ]
    },
    {
      id: "bp-fellowship-77",
      category: "Event Collateral",
      title: "77th World Baden-Powell Fellowship",
      files: [
        "Design_CV/77th World Baden-Powell Fellowship Event/Pamphlet - Taste of Malaysia.png",
        "Design_CV/77th World Baden-Powell Fellowship Event/Pamphlet - Kuih Koci.png",
        "Design_CV/77th World Baden-Powell Fellowship Event/Pamphlet - Onde - Onde.png",
        "Design_CV/77th World Baden-Powell Fellowship Event/Pamphlet - Seri Muka.png",
        "Design_CV/77th World Baden-Powell Fellowship Event/Kuih Koci Recipe Card.png",
        "Design_CV/77th World Baden-Powell Fellowship Event/Onde-Onde Recipe Card v1.png",
        "Design_CV/77th World Baden-Powell Fellowship Event/Onde-Onde Recipe Card v2.png",
        "Design_CV/77th World Baden-Powell Fellowship Event/Seri Muka Recipe Card Rounded.png",
        "Design_CV/77th World Baden-Powell Fellowship Event/Seri Muka Recipe Card Squared.png"
      ]
    },
    {
      id: "rover-gathering",
      category: "Event Poster",
      title: "Rover Gathering",
      files: [
        "Design_CV/POSTER ROVER GATHERING/Rover Gathering v1.png",
        "Design_CV/POSTER ROVER GATHERING/Rover Gathering v2.png",
        "Design_CV/POSTER ROVER GATHERING/Rover Gathering v3.png",
        "Design_CV/POSTER ROVER GATHERING/Rover Gathering v4.png"
      ]
    },
    {
      id: "internship-2025",
      category: "Internship 2025",
      title: "Designs during Internship 2025",
      files: [
        "Design_CV/Designs during Internship 2025/Merdeka Poster.png",
        "Design_CV/Designs during Internship 2025/Merdeka Day Story.png",
        "Design_CV/Designs during Internship 2025/Web Development Features Offer - Content with a Story.png",
        "Design_CV/Designs during Internship 2025/Web Development Features Offer - Fast and Secure.png",
        "Design_CV/Designs during Internship 2025/Web Development Features Offer - Optimized in All Screens.png",
        "Design_CV/Designs during Internship 2025/Web Development Features Offer - SEO Friendly.png",
        "Design_CV/Designs during Internship 2025/Story Highlight - Coming Soon.png",
        "Design_CV/Designs during Internship 2025/P&M Dark Favicon.png",
        "Design_CV/Designs during Internship 2025/P&M White Favicon.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 1.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 2.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 3.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 4.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 5.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 6.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 7.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 8.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 9.png",
        "Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 10.png",
        "Design_CV/Designs during Internship 2025/Website Launch Story.mp4",
        "Design_CV/Designs during Internship 2025/Story Video - Something About Us.mp4"
      ]
    },
    {
      id: "social-penang-heritage-day",
      category: "Social Media",
      title: "Penang Heritage Day",
      files: [
        "Design_CV/Design Materials for Social Media/Penang Heritage Day v1.png",
        "Design_CV/Design Materials for Social Media/Penang Heritage Day v2.png",
        "Design_CV/Design Materials for Social Media/Penang Heritage Day v3.png"
      ]
    },
    {
      id: "social-volunteer-day",
      category: "Social Media",
      title: "International Volunteer Day",
      files: [
        "Design_CV/Design Materials for Social Media/International Volunteer Day 1.png",
        "Design_CV/Design Materials for Social Media/International Volunteer Day 2.png",
        "Design_CV/Design Materials for Social Media/International Volunteer Day 3.png",
        "Design_CV/Design Materials for Social Media/International Volunteer Day 4.png"
      ]
    },
    {
      id: "social-womens-day",
      category: "Social Media",
      title: "International Women’s Day",
      files: [
        "Design_CV/Design Materials for Social Media/International Womens Day 1.png",
        "Design_CV/Design Materials for Social Media/International Womens Day 2.png",
        "Design_CV/Design Materials for Social Media/International Womens Day 3.png",
        "Design_CV/Design Materials for Social Media/International Womens Day 4.png"
      ]
    },
    {
      id: "social-justice-day",
      category: "Social Media",
      title: "World Day of Social Justice",
      files: [
        "Design_CV/Design Materials for Social Media/Word Day of Social Justice 1.png",
        "Design_CV/Design Materials for Social Media/Word Day of Social Justice 2.png",
        "Design_CV/Design Materials for Social Media/Word Day of Social Justice 3.png",
        "Design_CV/Design Materials for Social Media/Word Day of Social Justice 4.png"
      ]
    },
    {
      id: "social-working-women-spkk",
      category: "Social Media",
      title: "Working Women in SPKK",
      files: [
        "Design_CV/Design Materials for Social Media/Working Women in SPKK 1.png",
        "Design_CV/Design Materials for Social Media/Working Women in SPKK 2.png",
        "Design_CV/Design Materials for Social Media/Working Women in SPKK 3.png",
        "Design_CV/Design Materials for Social Media/Working Women in SPKK 4.png",
        "Design_CV/Design Materials for Social Media/Working Women in SPKK 5.png"
      ]
    },
    {
      id: "social-women-changed-world",
      category: "Social Media",
      title: "Women Who Changed the World",
      files: [
        "Design_CV/Design Materials for Social Media/Women Who Changed the World v1.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World v2.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World 1.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World 2.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World 3.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World 4.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World 5.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World 6.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World 7.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World 8.png",
        "Design_CV/Design Materials for Social Media/Women Who Changed the World 9.png"
      ]
    },
    {
      id: "uiux-drinkle",
      category: "UI/UX Prototype",
      title: "Drinkle — High Fidelity Prototypes",
      files: [
        "Design_CV/Drinkle - High Fidelity Prototypes.pdf"
      ]
    },
    {
      id: "uiux-book-reservation",
      category: "UI/UX Design",
      title: "Book Reservation System — Storyboard & UI",
      files: [
        "Design_CV/Storyboard & UI Designs for Book Reservation System.pdf"
      ]
    },
    {
      id: "freelance-youtube-banner",
      category: "Freelance Design",
      title: "YouTube Channel Banner",
      files: [
        "Design_CV/Freelance Design - YouTube Channel Banner.png"
      ]
    },
    {
      id: "other-scout-materials",
      category: "Scouting & Community",
      title: "21GTS & Troop Design Materials",
      files: [
        "Design_CV/Other Design Materials/AGM Invitation Card 2025.png",
        "Design_CV/Other Design Materials/HE Award 2025.png",
        "Design_CV/Other Design Materials/May Camp Promoting Poster 1.png",
        "Design_CV/Other Design Materials/May Camp Promoting Poster 2.png",
        "Design_CV/Other Design Materials/May Camp Promoting Poster 3.png",
        "Design_CV/Other Design Materials/21GTS Chrismast Post 1.png",
        "Design_CV/Other Design Materials/21GTS Chrismast Post 2.png",
        "Design_CV/Other Design Materials/Weekly Activity_Style 1.png",
        "Design_CV/Other Design Materials/Weekly Activity_Style 2.png",
        "Design_CV/Other Design Materials/Weekly Activity_Style 3.png",
        "Design_CV/Other Design Materials/No Activity.png"
      ]
    }
  ];

  let totalFiles = 0;

  const collections = rawCollections.map((col, colIdx) => {
    const mappedItems = col.files.map((rawPath, itemIdx) => {
      totalFiles += 1;
      return {
        id: `${col.id}-${itemIdx + 1}`,
        title: cleanTitle(rawPath),
        rawPath: rawPath,
        src: encodeAssetPath(rawPath),
        mediaType: inferType(rawPath)
      };
    });

    const firstImage = mappedItems.find((m) => m.mediaType === "image") || mappedItems[0];

    return {
      id: col.id,
      indexNum: String(colIdx + 1).padStart(2, "0"),
      category: col.category,
      title: col.title,
      count: mappedItems.length,
      coverItem: firstImage,
      items: mappedItems
    };
  });

  window.designCvCollections = collections;
  window.designCvTotalFiles = totalFiles;
})();
