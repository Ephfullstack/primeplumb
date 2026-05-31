/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue:         '#1A56C4',
          'blue-bright':'#2F9FE8',
          cyan:         '#00BFFF',
          navy:         '#04397A',
          'navy-deep':  '#052B5E',
          green:        '#5FBF2E',
          'green-bright':'#7FE000',
        },
        ink: '#0E1726',
      },
      fontFamily: {
        sans:    ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, rgba(5,43,94,0.92) 0%, rgba(4,57,122,0.82) 45%, rgba(4,57,122,0.50) 100%)',
      },
    },
  },
  plugins: [],
};
