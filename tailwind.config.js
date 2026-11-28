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
        theme: {
          canvas: 'var(--bg-canvas)',
          card: 'var(--bg-card)',
          'card-subtle': 'var(--bg-card-subtle)',
          surface: 'var(--bg-surface)',
          'surface-subtle': 'var(--bg-surface-subtle)',
          border: 'var(--border-color)',
          'border-subtle': 'var(--border-subtle)',
          'border-bright': 'var(--border-bright)',
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
          accent: 'var(--accent-color)',
          'accent-hover': 'var(--accent-hover)',
          'accent-text': 'var(--accent-text)',
          beacon: 'var(--status-beacon)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'vault-glow': '0 0 25px -5px rgba(6, 182, 212, 0.15)',
        'vault-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.15)',
        'obsidian-lg': '0 20px 40px -15px rgba(0, 0, 0, 0.8)',
        'cream-card': '0 8px 30px rgba(24, 24, 27, 0.04)',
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
