/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#579B93',
        secondary: '#E5A341',
        liner:'#E59217',
        glow: '#B6F5F5',
        news :'#7CF4F7',
        lightgreen :'#4AA7AC',
        cyclegray:'DBDBDB'
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [
  ],
}

