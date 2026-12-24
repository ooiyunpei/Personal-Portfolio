// Projects/designCvData.js
// Grouped Collection Cards for Visual Design (custom order, custom themes, and custom lead fan slides).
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

  const PDF_THUMBNAILS = {
    "images/Design_CV/Drinkle - High Fidelity Prototypes.pdf":
      "images/Design_CV/Thumbnail for Drinkle PDF.png",
    "images/Design_CV/Storyboard & UI Designs for Book Reservation System.pdf":
      "images/Design_CV/Thumbnail for BRS PDF.png"
  };

  const THEMES = {
    green: { bg: "#A4B0A1", ink: "#141614", subInk: "rgba(20, 22, 20, 0.75)" },
    blue: { bg: "#354652", ink: "#F5F5F1", subInk: "rgba(245, 245, 241, 0.76)" },
    terracotta: { bg: "#D59263", ink: "#141614", subInk: "rgba(20, 22, 20, 0.76)" },
    stone: { bg: "rgb(200, 195, 183)", ink: "#141614", subInk: "rgba(20, 22, 20, 0.74)" },
    charcoal: { bg: "#242A26", ink: "#F5F5F1", subInk: "rgba(245, 245, 241, 0.74)" }
  };

  const rawCollections = [
    // 1. Drinkle UIUX (Green Card)
    {
      id: "uiux-drinkle",
      category: "UI/UX Prototype",
      title: "Drinkle — High Fidelity Prototypes",
      theme: THEMES.green,
      files: [
        "images/Design_CV/Drinkle - High Fidelity Prototypes.pdf"
      ]
    },
    // 2. BRS UIUX
    {
      id: "uiux-book-reservation",
      category: "UI/UX Design",
      title: "Book Reservation Application — Storyboard & UI",
      theme: THEMES.terracotta,
      files: [
        "images/Design_CV/Storyboard & UI Designs for Book Reservation System.pdf"
      ]
    },
    // 3. 77 BP Fellowship 2026
    {
      id: "bp-fellowship-77",
      category: "Event Collateral",
      title: "77th World Baden-Powell Fellowship 2026",
      theme: THEMES.charcoal,
      files: [
        "images/Design_CV/77th World Baden-Powell Fellowship Event/Pamphlet - Taste of Malaysia.png",
        "images/Design_CV/77th World Baden-Powell Fellowship Event/Pamphlet - Kuih Koci.png",
        "images/Design_CV/77th World Baden-Powell Fellowship Event/Pamphlet - Onde - Onde.png",
        "images/Design_CV/77th World Baden-Powell Fellowship Event/Pamphlet - Seri Muka.png",
        "images/Design_CV/77th World Baden-Powell Fellowship Event/Kuih Koci Recipe Card.png",
        "images/Design_CV/77th World Baden-Powell Fellowship Event/Onde-Onde Recipe Card v1.png",
        "images/Design_CV/77th World Baden-Powell Fellowship Event/Onde-Onde Recipe Card v2.png",
        "images/Design_CV/77th World Baden-Powell Fellowship Event/Seri Muka Recipe Card Rounded.png",
        "images/Design_CV/77th World Baden-Powell Fellowship Event/Seri Muka Recipe Card Squared.png"
      ]
    },
    // 4. National Rover Conference 2026
    {
      id: "nrc-2026",
      category: "Event Branding",
      title: "National Rover Conference (NRC) 2026",
      theme: THEMES.blue,
      files: [
        "images/Design_CV/National Rover Conference (NRC) 2026/Banner Design 1.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Banner Design - Resize.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Actual Banner 1.jpeg",
        "images/Design_CV/National Rover Conference (NRC) 2026/Actual Banner 2.jpeg",
        "images/Design_CV/National Rover Conference (NRC) 2026/Front Page v1.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Front Page v2.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Front Page v3.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Front Page v4.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Front Page v5.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Last Page v1.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Last Page v2.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Last Page v3.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Last Page v4.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Last Page v5.png",
        "images/Design_CV/National Rover Conference (NRC) 2026/Last Page v6.png"
      ]
    },
    // 5. Merdeka Hike 2025
    {
      id: "merdeka-hike-2025",
      category: "Event Branding",
      title: "Merdeka Hike 2025",
      theme: THEMES.stone,
      files: [
        "images/Design_CV/Merdeka Hike 2025/MH25 Poster v1.png",
        "images/Design_CV/Merdeka Hike 2025/MH25 Poster v2.png",
        "images/Design_CV/Merdeka Hike 2025/MH25 Banner v1.png",
        "images/Design_CV/Merdeka Hike 2025/MH25 Banner v2.png",
        "images/Design_CV/Merdeka Hike 2025/Actual Banner on Merdeka Hike 2025 Event.jpeg"
      ]
    },
    // 6. World Day of Social Justice
    {
      id: "social-justice-day",
      category: "Social Media",
      title: "World Day of Social Justice",
      theme: THEMES.charcoal,
      files: [
        "images/Design_CV/Design Materials for Social Media/Word Day of Social Justice 1.png",
        "images/Design_CV/Design Materials for Social Media/Word Day of Social Justice 2.png",
        "images/Design_CV/Design Materials for Social Media/Word Day of Social Justice 3.png",
        "images/Design_CV/Design Materials for Social Media/Word Day of Social Justice 4.png"
      ]
    },
    // 7. International Women's Day
    {
      id: "social-womens-day",
      category: "Social Media",
      title: "International Women’s Day",
      theme: THEMES.terracotta,
      files: [
        "images/Design_CV/Design Materials for Social Media/International Womens Day 1.png",
        "images/Design_CV/Design Materials for Social Media/International Womens Day 2.png",
        "images/Design_CV/Design Materials for Social Media/International Womens Day 3.png",
        "images/Design_CV/Design Materials for Social Media/International Womens Day 4.png"
      ]
    },
    // 8. Women Who Changed the World
    {
      id: "social-women-changed-world",
      category: "Social Media",
      title: "Women Who Changed the World",
      theme: THEMES.green,
      files: [
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World v1.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World v2.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World 1.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World 2.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World 3.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World 4.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World 5.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World 6.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World 7.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World 8.png",
        "images/Design_CV/Design Materials for Social Media/Women Who Changed the World 9.png"
      ]
    },
    // 9. Working Women in SPKK
    {
      id: "social-working-women-spkk",
      category: "Social Media",
      title: "Working Women in SPKK",
      theme: THEMES.charcoal,
      files: [
        "images/Design_CV/Design Materials for Social Media/Working Women in SPKK 1.png",
        "images/Design_CV/Design Materials for Social Media/Working Women in SPKK 2.png",
        "images/Design_CV/Design Materials for Social Media/Working Women in SPKK 3.png",
        "images/Design_CV/Design Materials for Social Media/Working Women in SPKK 4.png",
        "images/Design_CV/Design Materials for Social Media/Working Women in SPKK 5.png"
      ]
    },
    // 10. Penang Heritage Day (Blue Card)
    {
      id: "social-penang-heritage-day",
      category: "Social Media",
      title: "Penang Heritage Day",
      theme: THEMES.blue,
      files: [
        "images/Design_CV/Design Materials for Social Media/Penang Heritage Day v1.png",
        "images/Design_CV/Design Materials for Social Media/Penang Heritage Day v2.png",
        "images/Design_CV/Design Materials for Social Media/Penang Heritage Day v3.png"
      ]
    },
    // 11. International Volunteer Day (rgb(200, 195, 183))
    {
      id: "social-volunteer-day",
      category: "Social Media",
      title: "International Volunteer Day",
      theme: THEMES.stone,
      files: [
        "images/Design_CV/Design Materials for Social Media/International Volunteer Day 1.png",
        "images/Design_CV/Design Materials for Social Media/International Volunteer Day 2.png",
        "images/Design_CV/Design Materials for Social Media/International Volunteer Day 3.png",
        "images/Design_CV/Design Materials for Social Media/International Volunteer Day 4.png"
      ]
    },
    // 12. Internship Designs (Blue Card + Web Dev Features Offer 3,4,5,6 placed before Merdeka & shown outside)
    {
      id: "internship-2025",
      category: "Internship 2025",
      title: "Designs during Internship 2025",
      theme: THEMES.blue,
      files: [
        "images/Design_CV/Designs during Internship 2025/Web Development Features Offer - Content with a Story.png",
        "images/Design_CV/Designs during Internship 2025/Web Development Features Offer - Fast and Secure.png",
        "images/Design_CV/Designs during Internship 2025/Web Development Features Offer - Optimized in All Screens.png",
        "images/Design_CV/Designs during Internship 2025/Web Development Features Offer - SEO Friendly.png",
        "images/Design_CV/Designs during Internship 2025/Merdeka Poster.png",
        "images/Design_CV/Designs during Internship 2025/Merdeka Day Story.png",
        "images/Design_CV/Designs during Internship 2025/Story Highlight - Coming Soon.png",
        "images/Design_CV/Designs during Internship 2025/P&M Dark Favicon.png",
        "images/Design_CV/Designs during Internship 2025/P&M White Favicon.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 1.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 2.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 3.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 4.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 5.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 6.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 7.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 8.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 9.png",
        "images/Design_CV/Designs during Internship 2025/Wi-Fi Strength Info 10.png",
        "images/Design_CV/Designs during Internship 2025/Website Launch Story.mp4",
        "images/Design_CV/Designs during Internship 2025/Story Video - Something About Us.mp4"
      ]
    },
    // 13. Rover Gathering
    {
      id: "rover-gathering",
      category: "Event Poster",
      title: "Rover Gathering",
      theme: THEMES.green,
      files: [
        "images/Design_CV/POSTER ROVER GATHERING/Rover Gathering v1.png",
        "images/Design_CV/POSTER ROVER GATHERING/Rover Gathering v2.png",
        "images/Design_CV/POSTER ROVER GATHERING/Rover Gathering v3.png",
        "images/Design_CV/POSTER ROVER GATHERING/Rover Gathering v4.png"
      ]
    },
    // 14. 21GTS (May Camp 3 posters placed as first 3 & shown outside)
    {
      id: "other-scout-materials",
      category: "Scouting & Community",
      title: "21GTS & Troop Design Materials",
      theme: THEMES.terracotta,
      files: [
        "images/Design_CV/Other Design Materials/May Camp Promoting Poster 1.png",
        "images/Design_CV/Other Design Materials/May Camp Promoting Poster 2.png",
        "images/Design_CV/Other Design Materials/May Camp Promoting Poster 3.png",
        "images/Design_CV/Other Design Materials/AGM Invitation Card 2025.png",
        "images/Design_CV/Other Design Materials/HE Award 2025.png",
        "images/Design_CV/Other Design Materials/21GTS Chrismast Post 1.png",
        "images/Design_CV/Other Design Materials/21GTS Chrismast Post 2.png",
        "images/Design_CV/Other Design Materials/Weekly Activity_Style 1.png",
        "images/Design_CV/Other Design Materials/Weekly Activity_Style 2.png",
        "images/Design_CV/Other Design Materials/Weekly Activity_Style 3.png",
        "images/Design_CV/Other Design Materials/No Activity.png"
      ]
    },
    // 15. YouTube Channel Banner (Blue Card)
    {
      id: "freelance-youtube-banner",
      category: "Freelance Design",
      title: "YouTube Channel Banner",
      theme: THEMES.blue,
      files: [
        "images/Design_CV/Freelance Design - YouTube Channel Banner.png"
      ]
    }
  ];

  let totalFiles = 0;

  const collections = rawCollections.map((col, colIdx) => {
    const mappedItems = col.files.map((rawPath, itemIdx) => {
      totalFiles += 1;
      const thumbRaw = PDF_THUMBNAILS[rawPath] || null;
      return {
        id: `${col.id}-${itemIdx + 1}`,
        title: cleanTitle(rawPath),
        rawPath: rawPath,
        src: encodeAssetPath(rawPath),
        thumbSrc: thumbRaw ? encodeAssetPath(thumbRaw) : null,
        mediaType: inferType(rawPath)
      };
    });

    const firstWithVisual =
      mappedItems.find((m) => m.mediaType === "image" || Boolean(m.thumbSrc)) ||
      mappedItems[0];

    return {
      id: col.id,
      indexNum: String(colIdx + 1).padStart(2, "0"),
      category: col.category,
      title: col.title,
      count: mappedItems.length,
      coverItem: firstWithVisual,
      theme: col.theme,
      items: mappedItems
    };
  });

  window.designCvCollections = collections;
  window.designCvTotalFiles = totalFiles;
})();
