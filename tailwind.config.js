/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Segoe UI Variable"', '"Noto Sans Arabic"', 'system-ui', 'sans-serif']
      },
      colors: {
        obsidian: {
          950: '#050814',
          900: '#090F22',
          850: '#0D152E',
          800: '#121D3D'
        }
      }
    }
  },
  plugins: []
};
