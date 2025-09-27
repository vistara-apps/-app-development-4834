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
          50: '#f0f9ff',
          500: '#7c3aed',
          600: '#6d28d9',
          700: '#5b21b6'
        },
        accent: {
          400: '#22d3ee',
          500: '#06b6d4'
        },
        surface: {
          50: '#f8fafc',
          100: '#f1f5f9',
          800: '#1e293b',
          900: '#0f172a'
        }
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px'
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)'
      }
    },
  },
  plugins: [],
}