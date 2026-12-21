import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#060709",
        charcoal: { DEFAULT: "#0C0E11", elevated: "#13161B", border: "#22262E" },
        ivory: "#F4F0E8",
        stone: { muted: "#A6A096", steel: "#6F7682" },
        crimson: { DEFAULT: "#98191D", bright: "#B52025", deep: "#5C0D10" },
      },
      fontFamily: {
        editorial: ["var(--font-cormorant)", "Georgia", "serif"],
        display: ["var(--font-cinzel)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
