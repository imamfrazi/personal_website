/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3B82F6' /* Tailwind blue-500 */,
        }
      },
      backgroundImage: {
        'grid-dots': "radial-gradient(rgba(59,130,246,0.03) 1px, transparent 1px)"
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography')
  ],
}
