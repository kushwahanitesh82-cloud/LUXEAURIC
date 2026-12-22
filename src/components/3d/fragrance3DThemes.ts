export interface Fragrance3DTheme {
  key: string;
  label: string;
  liquidColor: string;
  attenuationColor: string;
  glowColor: string;
  particleColor: string;
  bgGradient: string;
  rimLightColor: string;
  capAccent: string;
  ingredientShape: "oud" | "woody" | "floral" | "citrus" | "fresh" | "oriental" | "gourmand";
  ingredientLabel: string;
  notes: string;
  mood: string;
}

export const FRAGRANCE_3D_THEMES: Record<string, Fragrance3DTheme> = {
  OUD: {
    key: "OUD",
    label: "Oud",
    liquidColor: "#7E2E14",
    attenuationColor: "#A95224",
    glowColor: "#C6A66B",
    particleColor: "#E8C680",
    bgGradient: "radial-gradient(circle at 50% 42%, #481B35 0%, #210D1D 72%, #130610 100%)",
    rimLightColor: "#F2D18A",
    capAccent: "#C6A66B",
    ingredientShape: "oud",
    ingredientLabel: "Wild Assam Agarwood & Saffron Strands",
    notes: "Wild Assam Agarwood · Kashmiri Saffron · Smoked Leather",
    mood: "Opulent liquid gold with a regal 16-hour trail.",
  },
  WOODY: {
    key: "WOODY",
    label: "Woody",
    liquidColor: "#9A6230",
    attenuationColor: "#C48A4D",
    glowColor: "#D6B785",
    particleColor: "#DFC394",
    bgGradient: "radial-gradient(circle at 50% 42%, #3D251C 0%, #210D1D 72%, #14080F 100%)",
    rimLightColor: "#F0D7AC",
    capAccent: "#C6A66B",
    ingredientShape: "woody",
    ingredientLabel: "Mysore Sandalwood & Charred Cedar Rings",
    notes: "Sandalwood Mysore · Charred Cedar · Dry Vetiver",
    mood: "Warm architectural woods for timeless signature poise.",
  },
  FLORAL: {
    key: "FLORAL",
    label: "Floral",
    liquidColor: "#B75C77",
    attenuationColor: "#DF8FA8",
    glowColor: "#F0C9D4",
    particleColor: "#F5D7E0",
    bgGradient: "radial-gradient(circle at 50% 42%, #592642 0%, #2E1123 72%, #180812 100%)",
    rimLightColor: "#FFDCE6",
    capAccent: "#E2C391",
    ingredientShape: "floral",
    ingredientLabel: "Grasse Centifolia Petals & Orris Silk",
    notes: "Centifolia Rose · Madurai Jasmine · Orris Butter",
    mood: "Luminous dawn petals wrapped in cashmere veil.",
  },
  CITRUS: {
    key: "CITRUS",
    label: "Citrus",
    liquidColor: "#C99628",
    attenuationColor: "#EEC664",
    glowColor: "#FCE29A",
    particleColor: "#FFE69C",
    bgGradient: "radial-gradient(circle at 50% 42%, #4C3420 0%, #261419 72%, #15090E 100%)",
    rimLightColor: "#FFF1C1",
    capAccent: "#D4B375",
    ingredientShape: "citrus",
    ingredientLabel: "Calabrian Bergamot & Neroli Zest",
    notes: "Calabrian Bergamot · Tunisian Neroli · Amalfi Zest",
    mood: "Sunlit Mediterranean brightness with crystalline clarity.",
  },
  FRESH: {
    key: "FRESH",
    label: "Fresh",
    liquidColor: "#638D8E",
    attenuationColor: "#98C6C8",
    glowColor: "#CBE4E5",
    particleColor: "#E0F2F2",
    bgGradient: "radial-gradient(circle at 50% 42%, #243B40 0%, #1C1423 72%, #110914 100%)",
    rimLightColor: "#DCF3F4",
    capAccent: "#D8C6A3",
    ingredientShape: "fresh",
    ingredientLabel: "Sea Salt Crystals & Alpine Mist",
    notes: "Sea Salt Accord · White Musk · Alpine Cedar",
    mood: "Crisp mineral freshness balanced for all-day elegance.",
  },
  ORIENTAL: {
    key: "ORIENTAL",
    label: "Oriental",
    liquidColor: "#8C3B2B",
    attenuationColor: "#C4634E",
    glowColor: "#E3A77E",
    particleColor: "#ECC39C",
    bgGradient: "radial-gradient(circle at 50% 42%, #4F1F2E 0%, #210D1D 72%, #120610 100%)",
    rimLightColor: "#F6D1A8",
    capAccent: "#C6A66B",
    ingredientShape: "oriental",
    ingredientLabel: "Siam Benzoin Tears & Omani Myrrh",
    notes: "Benzoin Siam · Madagascar Vanilla · Omani Myrrh",
    mood: "Velvet spice and nocturnal amber seduction.",
  },
  GOURMAND: {
    key: "GOURMAND",
    label: "Gourmand",
    liquidColor: "#754522",
    attenuationColor: "#B37440",
    glowColor: "#DEAF7E",
    particleColor: "#EED0A8",
    bgGradient: "radial-gradient(circle at 50% 42%, #43251D 0%, #210D1D 72%, #120710 100%)",
    rimLightColor: "#F4D4A7",
    capAccent: "#C6A66B",
    ingredientShape: "gourmand",
    ingredientLabel: "Roasted Hazelnut & Madagascar Praline",
    notes: "Roasted Hazelnut · Dark Cacao · Salted Caramel",
    mood: "Dry, indulgent warmth crafted for intimate evenings.",
  },
};

export function getFragrance3DTheme(family?: string | null): Fragrance3DTheme {
  if (!family) return FRAGRANCE_3D_THEMES.OUD;
  const upper = family.toUpperCase().trim();
  return FRAGRANCE_3D_THEMES[upper] || FRAGRANCE_3D_THEMES.OUD;
}
