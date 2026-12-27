/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f7f4ee",
        card: "#fdfbf7",
        raised: "#efe9df",
        ink: {
          DEFAULT: "#1f1b16",
          secondary: "#5e554a",
          muted: "#7b7266",
        },
        cobalt: {
          DEFAULT: "#1d4ed8",
          hover: "#1e40af",
          soft: "#eff6ff",
        },
      },
      fontFamily: {
        sans: ['"Instrument Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};
