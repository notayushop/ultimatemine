/* ============================================================
   UltimateMine – Client Database
   ------------------------------------------------------------
   Naya client add karne ke liye bas ek object copy karein.
   'section' mein "popular", "recent" ya "all" likh sakte hain.
   ============================================================ */

const clientDatabase = [
     {
    id: "apollon-client",
    name: "Apollon Client",
    desc: "Apollon Client is a modified utility client for Minecraft Pocket Edition (MCPE) and Bedrock Edition ...",
    edition: "mcpe / bedrock",
    editionLabel: "MCPE / BEDROCK",
    platforms: ["Android 7.0+"],
    category: "pvp",
    logo: "apollon-logo.png",
    color: "#22d3ee",
    section: "recent"
  },
  {
    id: "apollon-client", // URL slug (HTML file ka naam)
    name: "Apollon Client",
    desc: "A performance-focused Minecraft Java client popular for PvP, FPS boosts and customization.",
    edition: "MCPE/Bedrock", // java ya bedrock
    editionLabel: "Pocket Edition",
    platforms: ["Android", "IOS",],
    category: "utility","pvp", // pvp ya performance
    logo: "apollon-logo.png", // assets/clients/ folder mein rakhein
    color: "#3b82f6",
    section: "recent"
  },
];
