/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f2f7f3',
          100: '#e5eee8',
          200: '#cfded5',
          300: '#adc8b8',
          400: '#88aa99',
          500: '#648e7d',
          600: '#4b7564',
          700: '#386457',
          800: '#315348',
          900: '#294139',
          950: '#182c25'
        },
        accent: {
          50: '#faf9f5',
          100: '#f2f0eb',
          200: '#e7e4dc',
          300: '#d7cfc0',
          400: '#a69b8d',
          500: '#736b60',
          600: '#5c5850',
          700: '#49443c',
          800: '#38332c',
          900: '#2d2b26',
          950: '#1a1916'
        },
        gray: {
          50: '#faf9f5',
          100: '#f2f0eb',
          200: '#e7e4dc',
          300: '#d7cfc0',
          400: '#a69b8d',
          500: '#736b60',
          600: '#5c5850',
          700: '#49443c',
          800: '#38332c',
          900: '#2d2b26',
          950: '#1a1916'
        },
        slate: {
          50: '#faf9f5',
          100: '#f2f0eb',
          200: '#e7e4dc',
          300: '#d7cfc0',
          400: '#a69b8d',
          500: '#736b60',
          600: '#5c5850',
          700: '#49443c',
          800: '#38332c',
          900: '#2d2b26',
          950: '#1a1916'
        },
        dark: {
          50: '#faf9f5',
          100: '#f0ede9',
          200: '#e5ded7',
          300: '#cbc3bd',
          400: '#afa6a0',
          500: '#8f8584',
          600: '#6f666b',
          700: '#4e454c',
          800: '#3b332f',
          900: '#2d2724',
          950: '#211d1b'
        }
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'sans-serif'
        ],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.08)',
        'glass-sm': '0 4px 16px rgba(0, 0, 0, 0.06)',
        glow: '0 0 20px rgba(100, 142, 125, 0.25)',
        'glow-lg': '0 0 40px rgba(100, 142, 125, 0.35)',
        card: '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 40px rgba(0, 0, 0, 0.08)',
        'inner-glow': 'inset 0 1px 0 rgba(255, 255, 255, 0.1)'
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(135deg, #e5eee8 0%, #bfd5c9 100%)',
        'gradient-dark': 'linear-gradient(135deg, #3b332f 0%, #211d1b 100%)',
        'gradient-glass':
          'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        'mesh-gradient': 'var(--site-warm-wash)'
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shimmer: 'shimmer 2s linear infinite',
        glow: 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(100, 142, 125, 0.25)' },
          '100%': { boxShadow: '0 0 30px rgba(100, 142, 125, 0.4)' }
        }
      },
      backdropBlur: {
        xs: '2px'
      },
      borderRadius: {
        '4xl': '2rem'
      }
    }
  },
  plugins: []
}
