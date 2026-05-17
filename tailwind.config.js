/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0f0f13',
          card: '#1a1a24',
          border: '#2a2a3a',
          accent: '#7c3aed',
          'accent-light': '#a78bfa',
          'accent-glow': '#7c3aed33',
          muted: '#6b7280',
          text: '#e5e7eb',
          subtext: '#9ca3af',
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(124,58,237,0.2)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
}
