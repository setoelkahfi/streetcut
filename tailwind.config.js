/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "cut-red": "#E24C3B",
        "cut-white": "#FBF3EF",
        "cut-blue": "#0088E0",
      },
    },
  },
  plugins: [],
};
