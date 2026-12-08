/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pitch: {
          bg: "#0f3d27",
          bg2: "#0a2a1b",
          card: "#0c3220",
          card2: "#164b31",
          line: "#24583d",
          line2: "#3a7253",
          accent: "#ffd60a",
          accent2: "#8fd3ff",
          text: "#f4f7f2",
          sub: "#c9dccf",
          muted: "#9dbda9",
        },
      },
      fontFamily: {
        sans: ["'Archivo Variable'", "system-ui", "sans-serif"],
        mono: ["'Archivo Variable'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "none",
        lift: "none",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: 0, transform: "translateY(6px)" }, "100%": { opacity: 1, transform: "none" } },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
      animation: {
        "fade-up": "fade-up 240ms cubic-bezier(0.16,1,0.3,1) both",
      },
    },
  },
  plugins: [],
};
