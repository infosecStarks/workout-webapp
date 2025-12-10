/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-navy': '#0F172A',
        'secondary-navy': '#1E3A8A',
        'accent-navy': '#3B82F6',
        'light-navy': '#E0E7FF',
        'success-green': '#10B981',
        'warning-orange': '#F59E0B',
        'neutral-gray': '#6B7280',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
