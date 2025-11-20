/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#0D253F", // Deep Blue
        "secondary": "#4DB6AC", // Soft Teal
        "background-light": "#F7F9FC", // Subtle Gray/Off-white
        "background-dark": "#0A1929", // Dark mode background
        "bubble-ai-light": "#E8ECF1", // AI bubble light
        "bubble-ai-dark": "#172A3A", // AI bubble dark
        "text-light": "#1A202C", // Main text light
        "text-dark": "#E2E8F0", // Main text dark
        "text-muted-light": "#718096",
        "text-muted-dark": "#A0AEC0",
        "text-charcoal": "#1A202C", // Dark text for light bg
        "success": "#7FD1B9", // Soft Green
        "emergency": "#F76C6C", // Warm, Controlled Red
        "card-light": "#FFFFFF",
        "card-dark": "#2C2C2E",
        "border-light": "#E5E5E7",
        "border-dark": "#38383A",
        "charcoal": "#2C2C2E",
        "danger": "#F76C6C",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"]
      },
      borderRadius: {
        DEFAULT: "1rem",
        lg: "1.5rem",
        xl: "2rem",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-slow': 'pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      boxShadow: {
        'glow-primary': '0 0 15px 0 rgba(168, 208, 230, 0.3)',
        'glow-emergency': '0 0 20px 5px rgba(247, 108, 108, 0.4)',
        'glow-emergency-hover': '0 0 25px 8px rgba(247, 108, 108, 0.5)',
        'aura': '0 10px 25px -3px rgba(168, 208, 230, 0.1), 0 4px 6px -2px rgba(168, 208, 230, 0.05)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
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