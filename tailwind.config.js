/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // ✅ Pastikan posisi ini tetap di atas "theme"
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}", // ✅ tambahkan jika pakai folder app/
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3B82F6', // Tailwind blue-500
        },
      },
      backgroundImage: {
        'grid-dots': "radial-gradient(rgba(59,130,246,0.03) 1px, transparent 1px)",
      },
      transitionProperty: {
        'theme': 'background-color, color', // ✅ untuk transisi halus antar tema
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
