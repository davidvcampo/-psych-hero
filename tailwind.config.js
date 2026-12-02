/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#1E5F86",
          800: "#2C7BAA",
          900: "#2670A0",
        },
        parchment: {
          DEFAULT: "#E3F3F7",
          50: "#F3FAFC",
          100: "#E3F3F7",
          200: "#C9E6EE",
        },
        gold: {
          DEFAULT: "#B0E0E6",
          light: "#D2EEF2",
          dark: "#1F6485",
        },
        sky: {
          DEFAULT: "#A9C8EF",
          deep: "#5C82BE",
        },
        charcoal: "#22252B",
      },
      fontFamily: {
        display: ["var(--font-source-serif)", "Georgia", "serif"],
        body: ["var(--font-public-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "card-punch": "radial-gradient(circle, rgba(30,95,134,0.10) 0%, rgba(30,95,134,0.10) 60%, transparent 61%)",
      },
    },
  },
  plugins: [],
};