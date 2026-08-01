/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      /* 🔥 COLORS (Design System) */
      colors: {
        primary: {
          600: "#4f46e5", // main
          500: "#6366f1",
          400: "#818cf8",
        },
        graySoft: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
        },
      },

      /* 🔥 FONT */
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },

      /* 🔥 SHADOWS */
      boxShadow: {
        soft: "0 4px 20px rgba(0,0,0,0.05)",
        card: "0 6px 30px rgba(0,0,0,0.08)",
      },

      /* 🔥 BORDER RADIUS */
      borderRadius: {
        xl: "14px",
        "2xl": "18px",
      },

      /* 🔥 TRANSITIONS */
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
