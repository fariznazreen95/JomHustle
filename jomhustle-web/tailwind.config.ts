import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        jh: {
          // LIGHT MODE
          bg: "#F9FAFB",
          card: "#FFFFFF",
          border: "#E5E7EB",
          text: "#0F172A",
          textMuted: "#4B5563",
          textSubtle: "#6B7280",

          neonCyan: "#22D3EE",
          neonCyanSoft: "#06B6D4",
          neonPurple: "#A855F7",
          neonPurpleDeep: "#7C3AED",

          success: "#16A34A",
          warning: "#F59E0B",
          danger: "#EF4444",

          // DARK MODE
          darkBg: "#020617",
          darkCard: "#020617",
          darkBorder: "#1F293B",
          darkText: "#F9FAFB",
          darkTextMuted: "#9CA3AF",
          darkTextSubtle: "#6B7280",
        },
      },
      boxShadow: {
        "jh-neon-cyan": "0 0 12px rgba(34, 211, 238, 0.6)",
        "jh-neon-cyan-soft": "0 0 8px rgba(34, 211, 238, 0.45)",
        "jh-neon-purple": "0 0 12px rgba(168, 85, 247, 0.6)",
        "jh-card-soft": "0 18px 35px rgba(15, 23, 42, 0.12)",
        "jh-card-dark": "0 18px 40px rgba(15, 23, 42, 0.75)",
      },
    },
  },
  plugins: [],
};

export default config;
