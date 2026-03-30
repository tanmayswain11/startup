/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          800: '#1A1C23',
          900: '#0F1115',
          950: '#0A0C10',
        },
        brutal: {
          bg: '#F5F5F0',
          lime: '#CCFF00',
          purple: '#E0B0FF',
          yellow: '#FFDE59',
          pink: '#FF91E9',
          blue: '#38BDF8',
          orange: '#FF5722',
          black: '#000000',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Public Sans', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      boxShadow: {
        'brutal': '6px 6px 0px 0px rgba(0,0,0,1)',
        'brutal-sm': '4px 4px 0px 0px rgba(0,0,0,1)',
        'brutal-lg': '12px 12px 0px 0px rgba(0,0,0,1)',
        'brutal-hover': '2px 2px 0px 0px rgba(0,0,0,1)',
      },
      borderWidth: {
        '4': '4px',
        '6': '6px',
        '8': '8px',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'spin-slow': 'spin 10s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        }
      }
    },
  },
  plugins: [],
}
