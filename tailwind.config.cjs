/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        priority: {
          low: '#10b981',
          medium: '#f59e0b',
          high: '#ef4444',
        },
        status: {
          'in-process': '#fcd34d',
          'need-to-start': '#d1d5db',
          'complete': '#a7f3d0',
          'blocked': '#fca5a5',
        },
        customGray: {
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        customGreen: {
          500: '#22c55e',
        },
        customPurple: {
          500: '#8b5cf6',
        },
        customOrange: {
          500: '#f97316',
        },
      }
    },
  },
  plugins: [],
}

