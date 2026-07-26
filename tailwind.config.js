module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#050505",
          light: "#0a0a0a",
          glass: "rgba(10, 10, 10, 0.7)",
        },
        primary: {
          DEFAULT: "#ffffff",
          dim: "#a3a3a3",
        },
        accent: {
          DEFAULT: "#3b82f6",
          glow: "rgba(59, 130, 246, 0.5)",
        },
        glass: {
          border: "rgba(255, 255, 255, 0.1)",
          background: "rgba(255, 255, 255, 0.05)",
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        glow: {
          "0%": {
            boxShadow: "0 0 5px rgba(59, 130, 246, 0.2)",
          },
          "100%": {
            boxShadow: "0 0 20px rgba(59, 130, 246, 0.6)",
          },
        },
      },
      fontFamily: {
        sans: ["Inter", "SF Pro Display", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};