import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        background: "#0A0A0F",
        foreground: "#FFFFFF",
        surface: {
          DEFAULT: "#12121A",
          light: "#171722",
          lighter: "#1C1C29",
        },
        primary: {
          DEFAULT: "#0055FF",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#00A3FF",
          foreground: "#04121F",
        },
        muted: {
          DEFAULT: "#8B8B9E",
          foreground: "#B9B9C9",
        },
        line: "rgba(255,255,255,0.08)",
        success: "#2EE6A8",
        danger: "#FF4D6D",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        display: ["var(--font-unbounded)", "var(--font-manrope)", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        "glow-sm": "0 0 24px -6px rgba(0, 163, 255, 0.5)",
        glow: "0 0 60px -12px rgba(0, 85, 255, 0.65)",
        "glow-lg": "0 0 120px -20px rgba(0, 122, 255, 0.55)",
        card: "0 24px 60px -32px rgba(0, 0, 0, 0.9)",
        inset: "inset 0 1px 0 0 rgba(255,255,255,0.08)",
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(ellipse at center, rgba(0,85,255,0.28), transparent 65%)",
        "hero-glow":
          "radial-gradient(60% 60% at 70% 40%, rgba(0,163,255,0.25) 0%, rgba(0,85,255,0.12) 40%, transparent 70%)",
        "card-sheen":
          "linear-gradient(135deg, rgba(255,255,255,0.06), transparent 40%)",
      },
      backgroundSize: {
        grid: "56px 56px",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.06)" },
        },
        aurora: {
          "0%": { transform: "translate3d(-10%, -10%, 0) rotate(0deg) scale(1)" },
          "50%": { transform: "translate3d(8%, 6%, 0) rotate(180deg) scale(1.15)" },
          "100%": { transform: "translate3d(-10%, -10%, 0) rotate(360deg) scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(600%)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "marquee-fast": "marquee 22s linear infinite",
        float: "float 7s ease-in-out infinite",
        "pulse-glow": "pulse-glow 6s ease-in-out infinite",
        aurora: "aurora 22s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "scan-line": "scan-line 5s linear infinite",
        "spin-slow": "spin-slow 18s linear infinite",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
