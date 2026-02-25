import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // TLH Brand Colors
        navy: {
          DEFAULT: "#1e3a5f",
          50: "#f0f4f8",
          100: "#d9e2ec",
          200: "#b3c5d9",
          300: "#8da8c6",
          400: "#678bb3",
          500: "#416ea0",
          600: "#1e3a5f",
          700: "#182e4c",
          800: "#122339",
          900: "#0c1726",
        },
        gold: {
          DEFAULT: "#c9a227",
          50: "#fdf9e9",
          100: "#faf0c3",
          200: "#f5e08d",
          300: "#efd057",
          400: "#e5c021",
          500: "#c9a227",
          600: "#a1821f",
          700: "#796117",
          800: "#51410f",
          900: "#292007",
        },
        cream: {
          DEFAULT: "#f5f0e8",
          50: "#fdfcfa",
          100: "#faf8f4",
          200: "#f5f0e8",
          300: "#e8e3db",
          400: "#d4cfc5",
          500: "#c0bbb0",
          600: "#9a958b",
          700: "#737066",
          800: "#4d4a41",
          900: "#26251c",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
