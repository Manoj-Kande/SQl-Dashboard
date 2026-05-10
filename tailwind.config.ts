import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Dark theme palette from original JSX files
        bg: {
          primary: "#0a0f1e",
          secondary: "#0f172a",
          tertiary: "#020617",
          card: "#0f172a",
          hover: "#1a2035",
        },
        border: {
          primary: "#1e293b",
          secondary: "#2d3f5f",
          glow: "#10b981",
        },
        accent: {
          green: "#10b981",
          "green-dim": "#064e3b",
          blue: "#3b82f6",
          "blue-dim": "#1e3a5f",
          purple: "#8b5cf6",
          "purple-dim": "#3b1f6e",
          orange: "#f97316",
          "orange-dim": "#431407",
          amber: "#f59e0b",
          "amber-dim": "#451a03",
          red: "#ef4444",
          "red-dim": "#450a0a",
          cyan: "#06b6d4",
          "cyan-dim": "#0c4a6e",
          pink: "#ec4899",
          "pink-dim": "#5c0a2e",
        },
        text: {
          primary: "#e2e8f0",
          secondary: "#94a3b8",
          tertiary: "#64748b",
          muted: "#475569",
        },
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "Courier New", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(135deg, #10b981 0%, #3b82f6 50%, #8b5cf6 100%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(16,185,129,0.05) 0%, rgba(59,130,246,0.05) 100%)",
        "glow-green":
          "radial-gradient(ellipse at 50% 50%, rgba(16,185,129,0.15) 0%, transparent 70%)",
        "glow-blue":
          "radial-gradient(ellipse at 50% 50%, rgba(59,130,246,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        "glow-green": "0 0 20px rgba(16,185,129,0.3)",
        "glow-blue": "0 0 20px rgba(59,130,246,0.3)",
        "glow-purple": "0 0 20px rgba(139,92,246,0.3)",
        card: "0 4px 24px rgba(0,0,0,0.4)",
        "card-hover": "0 8px 40px rgba(0,0,0,0.6)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.4s ease-out",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
