/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { paper: '#F8FAFC', navy: '#0F172A', solar: '#10B981', amber: { DEFAULT: '#F59E0B' } },
      fontFamily: { sans: ['"Plus Jakarta Sans Variable"', 'Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
};
