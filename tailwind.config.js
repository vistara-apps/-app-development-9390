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
          DEFAULT: 'hsl(215, 70%, 50%)',
          hover: 'hsl(215, 70%, 45%)',
        },
        accent: {
          DEFAULT: 'hsl(165, 60%, 45%)',
          light: 'hsl(165, 60%, 95%)',
        },
        text: {
          DEFAULT: 'hsl(215, 25%, 15%)',
          muted: 'hsl(215, 15%, 45%)',
        },
        bg: {
          DEFAULT: 'hsl(0, 0%, 100%)',
          secondary: 'hsl(215, 25%, 97%)',
        },
        border: 'hsl(215, 20%, 88%)',
        success: 'hsl(145, 60%, 45%)',
        warning: 'hsl(45, 90%, 55%)',
        error: 'hsl(0, 70%, 50%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '20px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(215, 25%, 15%, 0.08)',
        'card-hover': '0 8px 24px hsla(215, 25%, 15%, 0.12)',
        'modal': '0 16px 48px hsla(215, 25%, 15%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}