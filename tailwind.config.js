/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        glow: "0 0 45px rgba(255, 214, 232, 0.28)",
        candle: "0 0 18px rgba(247, 201, 72, 0.52)",
        soft: "0 34px 100px rgba(0, 0, 0, 0.32)",
      },
      colors: {
        ink: "#070915",
        midnight: "#101832",
        plum: "#473145",
        rose: "#f4a6a6",
        coral: "#b97962",
        moon: "#fffaf0",
        gold: "#efcba1",
        aqua: "#94d2bd",
        champagne: "#efcba1",
        porcelain: "#f7f1e8",
      },
    },
  },
  plugins: [],
};
