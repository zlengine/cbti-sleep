/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        'sleep-primary': '#0f0f2d',
        'sleep-secondary': '#1a1a3e',
        'sleep-purple': '#7c6faa',
        'sleep-purple-light': '#9588c4',
        'sleep-gold': '#f0c75e',
        'sleep-coral': '#e8845c',
        'sleep-blue': '#4a7fb5',
        'sleep-text': '#e8e6f0',
        'sleep-text-secondary': '#a8a4c0',
        'sleep-glass': 'rgba(255, 255, 255, 0.05)',
        'sleep-glass-border': 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Noto Sans SC', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
