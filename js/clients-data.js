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
    section: "popular"
  },
  {
    id: "badlion-client",
    name: "Badlion Client",
    desc: "A feature-rich Minecraft Java client with built-in mods, cosmetics and anti-cheat.",
    edition: "java",
    editionLabel: "Java Edition",
    platforms: ["Windows", "macOS"],
    category: "pvp,performance",
    logo: "badlion-logo.png",
    color: "#f59e0b",
    section: "popular"
  },
  {
    id: "onyx-client",
    name: "Onyx Client",
    desc: "A modern client offering utility modules and customization for Minecraft Java players.",
    edition: "java",
    editionLabel: "Java Edition",
    platforms: ["Windows"],
    category: "pvp,performance",
    logo: "onyx-logo.png",
    color: "#8b5cf6",
    section: "popular"
  },
  {
    id: "feather-client",
    name: "Feather Client",
    desc: "A lightweight Minecraft Java client focused on performance, mod support and a clean interface.",
    edition: "java",
    editionLabel: "Java Edition",
    platforms: ["Windows", "macOS", "Linux"],
    category: "performance",
    logo: "feather-logo.png",
    color: "#10b981",
    section: "all"
  },
  {
    id: "labymod",
    name: "Labymod",
    desc: "A modular Minecraft client with powerful addons and cosmetic features.",
    edition: "java",
    editionLabel: "Java Edition",
    platforms: ["Windows", "macOS", "Linux"],
    category: "performance",
    logo: "labymod-logo.png",
    color: "#ec4899",
    section: "recent"
  },
  {
    id: "salwyrr-client",
    name: "Salwyrr Client",
    desc: "A free Minecraft client focused on performance and ease of use.",
    edition: "java",
    editionLabel: "Java Edition",
    platforms: ["Windows"],
    category: "performance",
    logo: "salwyrr-logo.png",
    color: "#f97316",
    section: "recent"
  }
];