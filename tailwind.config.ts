import type { Config } from "tailwindcss";

// Design tokens: 5 font sizes, 2 families, 4px spacing scale (Tailwind default).
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    fontSize: {
      xs: ["0.75rem", { lineHeight: "1.125rem" }],
      sm: ["0.875rem", { lineHeight: "1.35rem" }],
      base: ["1rem", { lineHeight: "1.65rem" }],
      lg: ["1.25rem", { lineHeight: "1.85rem" }],
      "2xl": ["1.5rem", { lineHeight: "2rem" }],
      "3xl": ["clamp(1.75rem, 3.2vw, 2.5rem)", { lineHeight: "1.15" }],
      "4xl": ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.1" }],
      "5xl": ["clamp(2.5rem, 5.5vw, 4rem)", { lineHeight: "1.05" }],
      "6xl": ["clamp(2.75rem, 7vw, 5.25rem)", { lineHeight: "1" }],
      "7xl": ["clamp(3.25rem, 8vw, 6.5rem)", { lineHeight: "1" }],
    },
    extend: {
      colors: {
        paper: "#000000",
        paper2: "#120D11",
        ink: "#F5EEF2",
        wine: "#F472B6",
        blush: "#4A1D36",
        olive: "#C9A6B8",
        rule: "#2E2229",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
