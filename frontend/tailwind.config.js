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
        border: "hsl(var(--border-muted))",
        background: "hsl(var(--bg-app))",
        card: {
          DEFAULT: "hsl(var(--bg-card))",
          hover: "hsl(var(--bg-card-hover))"
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          glow: "hsl(var(--primary-glow))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))"
        },
        success: {
          DEFAULT: "hsl(var(--success))"
        },
        warning: {
          DEFAULT: "hsl(var(--warning))"
        },
        danger: {
          DEFAULT: "hsl(var(--danger))"
        },
        info: {
          DEFAULT: "hsl(var(--info))"
        },
        text: {
          main: "hsl(var(--text-main))",
          muted: "hsl(var(--text-muted))",
          dark: "hsl(var(--text-dark))"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      }
    },
  },
  plugins: [],
}
