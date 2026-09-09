/** @type {import("tailwindcss").Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: "#00d9ff",
          purple: "#7c3aed",
          pink: "#f472b6",
        },
      },
      fontFamily: {
        code: ['"Fira Code"', "monospace"],
      },
    },
  },
  plugins: [],
};
