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
        /* Parents' world */
        "haldi-deep": "#D4862C",
        marigold: "#F58A1F",
        terracotta: "#B85042",
        "khadi-cream": "#F5EBDC",
        "sandalwood-deep": "#6B4423",

        /* Son's world */
        "midnight-slate": "#0A0E1A",
        "steel-mist": "#2B3340",
        "phosphor-white": "#E8ECEF",
        "code-cyan": "#4ECDC4",

        /* Anna's bridge */
        "anna-saffron": "#E89B4A",
        "whatsapp-whisper": "#25D366",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Tiempos Headline", "Georgia", "serif"],
        ui: ["var(--font-geist)", "ui-sans-serif", "sans-serif"],
        hindi: ["var(--font-mukta)", "Noto Sans Devanagari", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "2px",
        md: "4px",
        lg: "8px",
      },
      spacing: {
        "space-1": "4px",
        "space-2": "8px",
        "space-3": "12px",
        "space-4": "16px",
        "space-6": "24px",
        "space-8": "32px",
        "space-12": "48px",
        "space-16": "64px",
        "space-24": "96px",
      },
      boxShadow: {
        parent: "0 8px 24px rgba(212,134,44,0.15), 0 2px 8px rgba(107,68,35,0.10)",
        "parent-hover": "0 14px 36px rgba(212,134,44,0.22), 0 4px 12px rgba(107,68,35,0.14)",
        son: "inset 0 0 40px rgba(78,205,196,0.08)",
        "son-hover": "inset 0 0 56px rgba(78,205,196,0.14)",
        anna: "0 2px 6px rgba(232,155,74,0.35)",
        "anna-hover": "0 4px 14px rgba(232,155,74,0.50)",
      },
      transitionTimingFunction: {
        "anna-ui": "cubic-bezier(0.22, 1, 0.36, 1)",
        "anna-loop": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
