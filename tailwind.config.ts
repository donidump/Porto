import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"], // manual control (recommended)
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        foreground: "#EDEDED",
        muted: "#A1A1AA",
        accent: "#6366F1", // Indigo
        card: "#111111",
        border: "#1F1F1F",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;