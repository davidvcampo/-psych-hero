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
          DEFAULT: "#1F4572",
          800: "#2F5F95",
          900: "#183A63",
        },
        parchment: {
          DEFAULT: "#DCE6F1",
          50: "#EBF1F8",
          100: "#DCE6F1",
          200: "#C6D6E8",
        },
        gold: {
          DEFAULT: "#96B3D2",
          light: "#B9CDE2",
          dark: "#2A5588",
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
        "card-punch": "radial-gradient(circle, rgba(31,69,114,0.10) 0%, rgba(31,69,114,0.10) 60%, transparent 61%)",
      },
    },
  },
  plugins: [],
};