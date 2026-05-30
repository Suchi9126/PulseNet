/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f172a",
        foreground: "#f1f5f9",
        card: "#1e293b",
        "card-hover": "#334155",
        accent: "#06b6d4",
        "accent-secondary": "#10b981",
        "accent-warm": "#f59e0b",
        "accent-alert": "#ef4444",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in",
        "slide-down": "slideDown 0.3s ease-out",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideDown: {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)" },
          "50%": { boxShadow: "0 0 30px rgba(6, 182, 212, 0.8)" },
        },
      },
    },
  },
  plugins: [],
}
