/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        skyhero: {
          DEFAULT: '#6F9FE8',
          light: '#8AB5F3',
          deep: '#5386D8',
        },
        gold: {
          DEFAULT: '#E5A91A',
          light: '#F5C443',
          dark: '#C48B0E',
        },
        obsidian: {
          DEFAULT: '#111315',
          card: '#191C20',
          border: '#262A30',
        },
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
        'card-hover': '0 20px 40px -12px rgba(15, 23, 42, 0.14)',
        search: '0 24px 60px -15px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
};
