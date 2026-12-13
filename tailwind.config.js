/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F8FA',
        ink: {
          DEFAULT: '#172B3A',
          muted: '#64748B',
        },
        brand: {
          DEFAULT: '#2E8B62',
          hover: '#247250',
          light: '#EBF7F1',
          border: '#BCE3D0',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          border: '#E5E7EB',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(23, 43, 58, 0.06), 0 1px 2px -1px rgba(23, 43, 58, 0.04)',
        'card-hover': '0 10px 25px -5px rgba(23, 43, 58, 0.08), 0 4px 10px -6px rgba(23, 43, 58, 0.05)',
      },
    },
  },
  plugins: [],
};
