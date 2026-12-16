import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        white: "#F7F2E5",
        ivory: "#F7F2E5",
        champagne: "#EDE1C9",
        charcoal: "#210D1D",
        beige: "#EFE6D4",
        plum: {
          deep: "#210D1D",
          royal: "#481B35",
          mauve: "#89546F",
          rose: "#A87891",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        dm: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.2em",
        editorial: "0.12em",
      },
    },
  },
  plugins: [],
};

export default config;
