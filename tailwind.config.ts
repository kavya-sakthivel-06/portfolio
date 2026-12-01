import type { Config } from "tailwindcss";

// Design tokens: 5 font sizes, 2 families, 4px spacing scale (Tailwind default).
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    fontSize: {
      xs: ["0.75rem", { lineHeight: "1.125rem" }],
      base: ["1rem", { lineHeight: "1.65rem" }],
      lg: ["1.25rem", { lineHeight: "1.85rem" }],
      "3xl": ["clamp(1.75rem, 3.2vw, 2.5rem)", { lineHeight: "1.15" }],
      "6xl": ["clamp(2.75rem, 7vw, 5.25rem)", { lineHeight: "1" }],
    },
    extend: {
      colors: {
        paper: "#FFFDFB",
        paper2: "#F7EFED",
        ink: "#1F1B18",
        wine: "#6B1E2E",
        blush: "#E9D3CD",
        olive: "#6B705C",
        rule: "#D8CCB6",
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
