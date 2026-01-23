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
        // Dark Mode Backgrounds
        dark: {
          primary: '#0B0F14',
          secondary: '#111827',
          card: '#0F172A',
          hover: '#1E293B',
        },
        // Gamma Green - Primary Accent
        gamma: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22C55E', // Primary Gamma Green
          600: '#16A34A', // Hover State
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        // Legacy primary (kept for backward compatibility)
        primary: {
          50: '#f5f7ff',
          100: '#ebf0fe',
          200: '#ced9fd',
          300: '#b1c2fb',
          400: '#7693f8',
          500: '#3b65f5',
          600: '#355bdc',
          700: '#2c4ca9',
          800: '#233d87',
          900: '#1d326e',
        },
        // Text Colors for Dark Mode
        text: {
          primary: '#E5E7EB',
          secondary: '#9CA3AF',
          muted: '#6B7280',
        },
        // Border Colors
        border: {
          default: 'rgba(34, 197, 94, 0.25)',
          light: 'rgba(255, 255, 255, 0.1)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Lora', 'serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      borderRadius: {
        'premium': '16px',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'gamma': '0 0 20px rgba(34, 197, 94, 0.3)',
        'gamma-lg': '0 0 40px rgba(34, 197, 94, 0.4)',
        'dark': '0 10px 40px rgba(0, 0, 0, 0.5)',
        'dark-lg': '0 20px 60px rgba(0, 0, 0, 0.7)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
