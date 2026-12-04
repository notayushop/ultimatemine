/* ============================================================
   UltimateMine – Client Database
   ------------------------------------------------------------
   Naya client add karne ke liye bas ek object copy karein.
   'section' mein "popular", "recent" ya "all" likh sakte hain.
   ============================================================ */

const clientDatabase = [
  {
    id: "lunar-client", // URL slug (HTML file ka naam)
    name: "Lunar Client",
    desc: "A performance-focused Minecraft Java client popular for PvP, FPS boosts and customization.",
    edition: "java", // java ya bedrock
    editionLabel: "Java Edition",
    platforms: ["Windows", "macOS", "Linux"],
    category: "pvp,performance", // pvp ya performance
    logo: "lunar-logo.png", // assets/clients/ folder mein rakhein
    color: "#3b82f6",
    section: "recent"
  },
  {
    id: "Apollon Client", // URL slug (HTML file ka naam)
    name: "ApollonClient",
    desc: "A performance-focused Minecraft Java client popular for PvP, FPS boosts and customization.",
    edition: "java", // java ya bedrock
    editionLabel: "Java Edition",
    platforms: ["Windows", "macOS", "Linux"],
    category: "pvp,performance", // pvp ya performance
    logo: "lunar-logo.png", // assets/clients/ folder mein rakhein
    color: "#3b82f6",
    section: "recent"
  },
];
