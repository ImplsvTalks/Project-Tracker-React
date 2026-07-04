export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glass: '0 24px 80px rgba(15, 23, 42, 0.18)'
      },
      colors: {
        surface: '#0f172a',
        surfaceSoft: '#111827',
        accent: '#8b5cf6',
        accentSoft: '#a78bfa'
      }
    }
  },
  plugins: []
};
