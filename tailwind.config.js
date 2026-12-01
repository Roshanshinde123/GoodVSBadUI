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
          DEFAULT: '#12345A', // Navy Blue
          dark: '#0B213A',
          light: '#1C4B7F',
        },
        secondary: {
          DEFAULT: '#2878B5', // Medical Blue
          dark: '#1D5D8E',
          light: '#4293D1',
        },
        accent: {
          DEFAULT: '#18A6A6', // Teal
          dark: '#128282',
          light: '#E6F7F7',
          hover: '#149191',
        },
        dark: '#172B45', // Text Dark Navy
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#F4F7FB', // Light Background
          subtle: '#EAEFF6',
          border: '#D8E2EC',
        },
        muted: '#586E85',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 8px -1px rgba(18, 52, 90, 0.06), 0 1px 3px -1px rgba(18, 52, 90, 0.04)',
        'card': '0 4px 16px -2px rgba(18, 52, 90, 0.08), 0 2px 6px -1px rgba(18, 52, 90, 0.04)',
        'card-hover': '0 12px 28px -4px rgba(18, 52, 90, 0.12), 0 4px 12px -2px rgba(18, 52, 90, 0.06)',
      }
    },
  },
  plugins: [],
}
