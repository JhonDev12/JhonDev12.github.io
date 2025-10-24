/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4f6df1", // azul profesional
        secondary: "#22c55e", // acento sobrio
        dark: "#0b0f15",
      },
    },
  },
  plugins: [],
}
