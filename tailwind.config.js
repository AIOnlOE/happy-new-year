/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#050814',
          900: '#080D21',
          800: '#0F1634',
        },
        nebula: {
          900: '#161030',
          800: '#221746',
          700: '#31215E',
        },
        warmgold: {
          200: '#FCEBC4',
          300: '#F7D896',
          400: '#EFC26A',
          500: '#D9A441',
        },
        softpink: {
          200: '#FBD5E5',
          300: '#F5ACC9',
          400: '#E982AD',
        },
        heartrose: {
          400: '#F06A8A',
          500: '#DC4C72',
        },
        ivory: {
          50: '#FCF9F3',
          100: '#F7F1E5',
          200: '#EDE2CE',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 32px rgba(247, 216, 150, 0.16)',
        pinkglow: '0 0 36px rgba(245, 172, 201, 0.18)',
        polaroid: '0 18px 40px -12px rgba(3, 5, 16, 0.72), 0 4px 12px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
