/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#090D16',
          surface: '#0C1220',
          card: '#101827',
          overlay: '#162033',
        },
        sky: {
          200: 'rgb(var(--accent-200) / <alpha-value>)',
          300: 'rgb(var(--accent-300) / <alpha-value>)',
          400: 'rgb(var(--accent-400) / <alpha-value>)',
          500: 'rgb(var(--accent-500) / <alpha-value>)',
          600: 'rgb(var(--accent-600) / <alpha-value>)',
          950: 'rgb(var(--accent-950) / <alpha-value>)',
        },
        teal: {
          300: 'rgb(var(--accent2-300) / <alpha-value>)',
          400: 'rgb(var(--accent2-400) / <alpha-value>)',
          500: 'rgb(var(--accent2-500) / <alpha-value>)',
          600: 'rgb(var(--accent2-600) / <alpha-value>)',
        },
        electric: {
          DEFAULT: 'rgb(var(--accent-600) / <alpha-value>)',
          300: 'rgb(var(--accent-300) / <alpha-value>)',
          400: 'rgb(var(--accent-400) / <alpha-value>)',
          500: 'rgb(var(--accent-500) / <alpha-value>)',
          600: 'rgb(var(--accent-600) / <alpha-value>)',
          700: 'rgb(var(--accent-600) / <alpha-value>)',
        },
        neon: {
          DEFAULT: 'rgb(var(--accent2-500) / <alpha-value>)',
          300: 'rgb(var(--accent2-300) / <alpha-value>)',
          400: 'rgb(var(--accent2-400) / <alpha-value>)',
          500: 'rgb(var(--accent2-500) / <alpha-value>)',
          600: 'rgb(var(--accent2-600) / <alpha-value>)',
          700: 'rgb(var(--accent2-600) / <alpha-value>)',
        },
        dark: {
          border: 'rgba(148, 163, 184, 0.14)',
          cardBorder: 'rgb(var(--accent-400) / 0.2)',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'glow-purple': '0 10px 30px -10px rgb(var(--accent-600) / 0.28)',
        'glow-neon': '0 10px 30px -10px rgb(var(--accent2-500) / 0.28)',
        'glass': '0 8px 28px 0 rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at 50% 50%, rgb(var(--accent-500) / 0.1) 0%, transparent 70%)',
        'neon-gradient': 'linear-gradient(135deg, rgb(var(--accent-500)) 0%, rgb(var(--accent2-500)) 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.01) 100%)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatRev 7s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatRev: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 0.95 },
        }
      }
    },
  },
  plugins: [],
}
