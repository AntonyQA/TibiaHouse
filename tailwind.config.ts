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
        // Dark medieval palette
        parchment: "#e8dcc0",
        gold: {
          DEFAULT: "#c9a227",
          soft: "#d9bb55",
          dark: "#8a6d1b",
        },
        ink: {
          900: "#0c0a07",
          800: "#15110b",
          700: "#1d1812",
          600: "#2a2219",
          500: "#3a2f22",
        },
        blood: "#8b1e1e",
        moss: "#3f6212",
      },
      fontFamily: {
        display: ["Cinzel", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(201,162,39,0.35), 0 2px 12px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
