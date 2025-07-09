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
          low: {
            DEFAULT: '#dcfce7',
            text: '#16a34a',
          },
          medium: {
            DEFAULT: '#fef3c7',
            text: '#d97706',
          },
          high: {
            DEFAULT: '#fee2e2',
            text: '#dc2626',
          },
        },
        status: {
          'in-process': {
            DEFAULT: '#fef3c7',
            text: '#d97706',
          },
          'need-to-start': {
            DEFAULT: '#e5e7eb',
            text: '#4b5563',
          },
          'complete': {
            DEFAULT: '#dcfce7',
            text: '#16a34a',
          },
          'blocked': {
            DEFAULT: '#fee2e2',
            text: '#dc2626',
          },
        },
        customGray: {
          50: '#f9fafb',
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
          600: '#16a34a',
        },
        customBlue: {
          100: '#e0f2fe',
          700: '#0369a1',
        },
        customPurple: {
          100: '#ede9fe',
          700: '#6d28d9',
        },
        customOrange: {
          100: '#ffedd5',
          700: '#c2410c',
        },
      }
    },
  },
  plugins: [],
}

