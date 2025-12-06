/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6366f1', // Indigo 500
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#ec4899', // Pink 500
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#8b5cf6', // Violet 500
          foreground: '#ffffff',
        },
        background: '#0f172a', // Slate 900
        surface: '#1e293b', // Slate 800
        muted: '#64748b', // Slate 500
      }
    },
  },
  plugins: [],
}
