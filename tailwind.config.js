/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        cream: "#FFF8F3",
        blossom: "#FFB6C1",
        "blossom-soft": "#FFD9DF",
        "blossom-deep": "#FF9EB0",
        rose: "#E8B4B8",
        "rose-gold": "#D4A5A5",
        wine: "#8B3A3A",
        "wine-soft": "#A85959",
        lavender: "#D4C5E2",
        "lavender-soft": "#E8DFF0",
        ink: "#4A2C2C",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif SC"', "serif"],
        cn: ['"Noto Serif SC"', "serif"],
        script: ['"Dancing Script"', "cursive"],
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(232, 180, 184, 0.45)",
        "soft-lg": "0 20px 60px -15px rgba(232, 180, 184, 0.55)",
        glow: "0 0 30px rgba(255, 182, 193, 0.6)",
        "inner-soft": "inset 0 2px 12px rgba(232, 180, 184, 0.25)",
      },
      backgroundImage: {
        "gradient-romance":
          "linear-gradient(135deg, #FFF8F3 0%, #FFE9EE 40%, #FBD9E0 100%)",
        "gradient-blush":
          "linear-gradient(180deg, #FFF8F3 0%, #FFE5EC 100%)",
        "gradient-rose-gold":
          "linear-gradient(135deg, #FFB6C1 0%, #E8B4B8 50%, #D4A5A5 100%)",
        "gradient-button":
          "linear-gradient(135deg, #FF9EB0 0%, #E8B4B8 100%)",
      },
      keyframes: {
        "float-up": {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "heartbeat": {
          "0%, 100%": { transform: "scale(1)" },
          "15%": { transform: "scale(1.15)" },
          "30%": { transform: "scale(1)" },
          "45%": { transform: "scale(1.12)" },
          "60%": { transform: "scale(1)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 182, 193, 0.4)" },
          "50%": { boxShadow: "0 0 35px rgba(255, 182, 193, 0.8)" },
        },
        "wiggle": {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-3deg)" },
          "75%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        "float-up": "float-up 0.8s ease-out forwards",
        "heartbeat": "heartbeat 1.4s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "wiggle": "wiggle 0.4s ease-in-out",
      },
    },
  },
  plugins: [],
};
