import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        salon: {
          paper: "#fbf7ef",
          card: "#fffdf9",
          ink: "#191714",
          muted: "#7b746b",
          line: "#e9dfd2",
          gold: "#c59b6d",
          goldDark: "#987047",
          blush: "#ead8ca",
          smoke: "#f2ece4"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        luxury: "0 24px 80px rgba(36, 29, 21, 0.10)",
        soft: "0 16px 45px rgba(36, 29, 21, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
