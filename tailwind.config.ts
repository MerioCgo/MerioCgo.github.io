import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1020",
          deep: "#06080F",
          soft: "#111832",
        },
        glow: {
          blue: "#4C8DFF",
          purple: "#9B6BFF",
        },
        ink: {
          DEFAULT: "#E8EAF3",
          dim: "#9AA3C0",
          faint: "#5C6488",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        accent: ["var(--font-poppins)", "sans-serif"],
      },
      backgroundImage: {
        "glow-radial":
          "radial-gradient(circle at 50% 0%, rgba(76,141,255,0.18), transparent 60%)",
        aurora:
          "linear-gradient(135deg, rgba(76,141,255,0.15), rgba(155,107,255,0.15))",
      },
      boxShadow: {
        glow: "0 0 40px rgba(76,141,255,0.25)",
        "glow-purple": "0 0 40px rgba(155,107,255,0.25)",
      },
      animation: {
        twinkle: "twinkle 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        twinkle: {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
