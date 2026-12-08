/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        clay: {
          DEFAULT: '#C2703E',
          light: '#D4895A',
          dark: '#A85A2C',
        },
        loam: {
          DEFAULT: '#3B2F20',
          light: '#5C4A35',
          lighter: '#7A6550',
        },
        wheat: {
          DEFAULT: '#E8D5A3',
          dark: '#D4BE88',
          darker: '#BFA870',
        },
        sky: {
          DEFAULT: '#7BA7C9',
          light: '#9BBDD9',
          dark: '#5A8FB5',
        },
        parchment: {
          DEFAULT: '#FAF6F0',
          dark: '#F0E8DC',
          darker: '#E4D5C0',
        },
        muted: {
          DEFAULT: '#8A7560',
          light: '#B09A80',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Courier New', 'monospace'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.0' }],
        '8xl': ['6rem', { lineHeight: '0.95' }],
        '9xl': ['8rem', { lineHeight: '0.9' }],
      },
      animation: {
        'ticker': 'scrollTicker 50s linear infinite',
        'float': 'floatSlow 6s ease-in-out infinite',
        'shimmer': 'shimmer 4s linear infinite',
        'pulse-clay': 'pulse-clay 2.5s ease-in-out infinite',
      },
      backgroundImage: {
        'plat-grid': "linear-gradient(rgba(59,47,32,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,47,32,0.04) 1px, transparent 1px)",
        'golden-gradient': 'linear-gradient(135deg, #C2703E, #E8D5A3, #C2703E)',
        'sunset-gradient': 'linear-gradient(180deg, #FAF6F0 0%, #F0E8DC 40%, #E8D5A3 80%, #D4BE88 100%)',
      },
      boxShadow: {
        'clay-sm': '0 4px 14px rgba(194, 112, 62, 0.2)',
        'clay-md': '0 8px 28px rgba(194, 112, 62, 0.25)',
        'clay-lg': '0 20px 50px rgba(194, 112, 62, 0.3)',
        'loam-sm': '0 4px 14px rgba(59, 47, 32, 0.1)',
        'loam-md': '0 8px 28px rgba(59, 47, 32, 0.15)',
        'inner-wheat': 'inset 0 1px 0 rgba(232, 213, 163, 0.5)',
      },
      borderRadius: {
        'sm': '3px',
        DEFAULT: '6px',
        'lg': '10px',
        'xl': '16px',
        '2xl': '24px',
      },
    },
  },
  plugins: [],
};