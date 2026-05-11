/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Surfaces
        canvas: "#FAF8F4",
        paper: "#FFFFFF",
        cream: "#F4ECDC",
        sand: "#EFE5D0",
        // Ink (text)
        ink: {
          DEFAULT: "#0B0B09",
          70: "#3A3935",
          50: "#6B6963",
          30: "#A8A59C",
          10: "rgba(11,11,9,0.10)",
          5: "rgba(11,11,9,0.06)",
        },
        // Brand
        terra: {
          DEFAULT: "#C84323",
          deep: "#8C2A14",
          soft: "#FDEFE9",
          line: "rgba(200,67,35,0.22)",
        },
        gold: {
          DEFAULT: "#D89A2A",
          soft: "#FBF1DE",
          deep: "#9A6A14",
        },
        olive: "#5E6B3A",
        indigo: {
          DEFAULT: "#1C2E4A",
          soft: "#E6EAF1",
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', '"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        arabic: ['"Tajawal"', '"IBM Plex Sans Arabic"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 7vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.025em" }],
        "display-l": ["clamp(2.25rem, 4.6vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.022em" }],
        "display-m": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.08", letterSpacing: "-0.015em" }],
      },
      maxWidth: {
        container: "1240px",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 1px 0 rgba(11,11,9,0.04), 0 12px 32px -20px rgba(11,11,9,0.25)",
        deep: "0 2px 0 rgba(11,11,9,0.06), 0 30px 60px -30px rgba(11,11,9,0.32)",
        ring: "inset 0 0 0 1px rgba(11,11,9,0.08)",
      },
      backgroundImage: {
        "warm-gradient":
          "radial-gradient(1200px 700px at 90% -10%, rgba(200,67,35,0.10), transparent 60%), radial-gradient(900px 500px at -10% 110%, rgba(28,46,74,0.06), transparent 60%)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { opacity: "0", transform: "translateX(-12px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "slide-in": "slide-in 0.6s ease-out both",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};
