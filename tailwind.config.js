/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f5f6f8",
          100: "#e7e9ed",
          200: "#cfd3dc",
          300: "#a9afbe",
          400: "#7c8499",
          500: "#5c6478",
          600: "#454c5e",
          700: "#363b49",
          800: "#262a34",
          900: "#181a21",
        },
        brand: {
          50: "#eef4ff",
          100: "#d9e6ff",
          200: "#b3ccff",
          300: "#7fa8ff",
          400: "#4d7eff",
          500: "#2a5cf0",
          600: "#1d44c4",
          700: "#1a399c",
          800: "#1a3179",
          900: "#172a5e",
        },
        signal: {
          good: "#1a7f4e",
          warn: "#a35b00",
          bad: "#c4291a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
