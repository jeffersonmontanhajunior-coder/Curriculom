import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vinho: "#741a2f",
        "vinho-claro": "#9c2d47",
        pessego: "#ffc6a8",
        "pessego-claro": "#ffe4d6",
        creme: "#faf6f2",
        papel: "#f5f0eb",
        grafite: "#2d2420",
        warm: "#8b7d72",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Cormorant Garamond", "Georgia", "serif"],
      },
      boxShadow: {
        vintage: "0 2px 12px rgba(45,36,32,0.06), 0 8px 32px rgba(45,36,32,0.04)",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.5s ease",
      },
    },
  },
  plugins: [],
};

export default config;
