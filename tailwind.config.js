/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      colors: {
        background: '#f1f5f9', // Light off-white
        surface: '#ffffff', // Clean white
        'surface-light': '#f8fafc',
        primary: '#1e40af', // Deep blue
        secondary: '#3b82f6',
        accent: '#10b981', // Clean green
        'accent-dark': '#059669', // Darker green for LIVE
        'text-main': '#0f172a', // Dark slate
        'text-muted': '#64748b',
        'border-color': '#e2e8f0',
      },
      boxShadow: {
        'clean': '0 2px 10px rgba(0, 0, 0, 0.05)',
        'clean-hover': '0 10px 25px rgba(0, 0, 0, 0.1)',
      },
    },
  },
  plugins: [],
}
