/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
        inter: ['"Inter Tight"', 'sans-serif'],
      },
      colors: {
        bg: '#FAFAF6',
        surface: '#FFFFFF',
        'text-primary': '#1E2B18',
        'text-secondary': '#6A7A5C',
        accent: '#5E7A3C',
        'accent-light': '#EBF3DF',
        'accent-hover': '#4C6630',
        peach: '#F2A67B',
        'peach-light': '#FFF0E8',
        divider: '#E3EAD8',
        'dark-green': '#1E2B18',
      },
      maxWidth: {
        content: '1180px',
      },
      boxShadow: {
        card: '0 2px 16px rgba(30,43,35,0.05)',
        'card-hover': '0 8px 32px rgba(30,43,35,0.12)',
      },
      borderRadius: {
        '2xl': '20px',
        '4xl': '32px',
        pill: '999px',
      },
    },
  },
  plugins: [],
};
