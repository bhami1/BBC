/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        "custom-white":'#F9F9F9',
        'custom-blue': '#4169E1',
        'custom-indigo': '#000F89',
      },
      fontFamily: {
        satoshi: ['Satoshi', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', 'sans-serif'],
      }
    },
  },
  variants:{
    textColor:['active']
  },
  plugins: [],
}
