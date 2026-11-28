/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#050507',
          900: '#09090B',
          850: '#0D0E12',
          800: '#111216',
          750: '#171921',
          700: '#1F222E',
          border: 'rgba(255, 255, 255, 0.08)',
          'border-hover': 'rgba(255, 255, 255, 0.16)',
        },
        vault: {
          cyan: '#06B6D4',
          emerald: '#10B981',
          silver: '#E4E4E7',
          muted: '#71717A',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'vault-glow': '0 0 25px -5px rgba(6, 182, 212, 0.15)',
        'vault-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.15)',
        'obsidian-lg': '0 20px 40px -15px rgba(0, 0, 0, 0.8)',
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'spin-reverse-slow': 'spin 25s linear infinite reverse',
      }
    },
  },
  plugins: [],
};
