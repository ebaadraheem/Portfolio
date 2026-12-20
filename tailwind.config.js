/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Academic palette — mirrors the CV (navy + gold on warm paper white)
        paper: "#FAF8F4",
        "paper-alt": "#F1EDE4",
        ink: "#1B2430",
        "ink-muted": "#4A5261",
        navy: {
          DEFAULT: "#1F3864",
          dark: "#152643",
          light: "#2F4E82",
        },
        gold: {
          DEFAULT: "#B08D57",
          light: "#D8C39E",
        },
        line: "#DED8C9",
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "'Times New Roman'", "Times", "serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
