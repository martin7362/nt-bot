import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          950: "#082f49",
        },
        accent: {
          gold: "#c9a227",
          navy: "#1e3a5f",
        },
        // 2026 Visual Lexicon palette
        lexicon: {
          teal: "#008080",
          "teal-deep": "#006666",
          "aquatic": "#5DC7B7",
          "cool-blue": "#D7EFFF",
          "jade": "#AEB8A0",
          "plum-noir": "#351E28",
          "persimmon": "#FF5C34",
          "wasabi": "#E9F056",
          "dusk": "#4C5578",
          "milk": "#F8F6F3",
          "clay": "#C4A77D",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-geist-mono)", "Georgia", "serif"],
        display: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        body: ["var(--font-roboto)", "system-ui", "sans-serif"],
      },
      backdropBlur: {
        glass: "20px",
        "glass-strong": "24px",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 128, 128, 0.12)",
        "glass-teal": "0 8px 40px rgba(0, 128, 128, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
