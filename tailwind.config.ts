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
        navy: {
          DEFAULT: "#0D1B2A",
          deep: "#080F18",
          light: "#152235",
          mid: "#1C2E44",
        },
        yellow: {
          DEFAULT: "#F5C518",
          light: "#F9D54A",
          dark: "#D4A80E",
        },
        steel: {
          DEFAULT: "#4A90B8",
          light: "#6AAFD4",
          dark: "#326A8A",
        },
        slate: {
          text: "#A8B8CC",
          line: "rgba(255,255,255,0.08)",
        },
      },
      fontFamily: {
        display: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        accent: ["var(--font-dm-mono)", "monospace"],
      },
      backgroundImage: {
        "hero-mesh":
          "radial-gradient(ellipse at 10% 30%, rgba(74,144,184,0.20) 0%, transparent 50%), radial-gradient(ellipse at 90% 10%, rgba(245,197,24,0.10) 0%, transparent 40%), radial-gradient(ellipse at 55% 95%, rgba(74,144,184,0.12) 0%, transparent 45%)",
        "card-glow": "linear-gradient(145deg, rgba(74,144,184,0.12), rgba(245,197,24,0.06))",
        "yellow-steel": "linear-gradient(135deg, #F5C518 0%, #4A90B8 100%)",
        "steel-navy": "linear-gradient(135deg, #4A90B8 0%, #0D1B2A 100%)",
      },
      keyframes: {
        "blob-drift": {
          "0%, 100%": { transform: "translate(0,0) scale(1)" },
          "40%": { transform: "translate(24px,-32px) scale(1.06)" },
          "70%": { transform: "translate(-16px,20px) scale(0.96)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.5)", opacity: "0" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "blob-drift": "blob-drift 16s ease-in-out infinite",
        "blob-drift-slow": "blob-drift 24s ease-in-out infinite reverse",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
        "shimmer": "shimmer 2.4s linear infinite",
        "fade-up": "fade-up 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
