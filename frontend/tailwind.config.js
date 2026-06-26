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
<<<<<<< HEAD
        background: '#0F1117',
        surface:    'rgba(255,255,255,0.06)',
        card:       'rgba(255,255,255,0.08)',
        border:     'rgba(255,255,255,0.10)',
        primary:    '#DAA464',
        secondary:  '#DEC384',
        accent:     '#E8DDB4',
        slate:      '#767F9E',
        success:    '#22C55E',
        warning:    '#F59E0B',
        danger:     '#EF4444',
        info:       '#38BDF8',
        text: {
          main:  '#FFFFFF',
          sub:   'rgba(255,255,255,0.70)',
          muted: 'rgba(255,255,255,0.40)',
          dark:  '#0F1117',
        },
        gold: {
          1: '#767F9E',
          2: '#DAA464',
          3: '#DEC384',
          4: '#E8DDB4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card:  '24px',
        btn:   '16px',
        input: '16px',
        modal: '28px',
      },
      animation: {
        'fade-in-up':  'fadeInUp 0.45s cubic-bezier(0.4,0,0.2,1) both',
        'fade-in':     'fadeIn 0.3s ease both',
        'scale-in':    'scaleIn 0.3s cubic-bezier(0.4,0,0.2,1) both',
        'slide-right': 'slideInRight 0.35s cubic-bezier(0.4,0,0.2,1) both',
        'spin-slow':   'spin-slow 3s linear infinite',
        'float':       'float 3s ease-in-out infinite',
        'pulse-glow':  'pulse-glow 2.5s ease infinite',
      },
=======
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
>>>>>>> origin/main
    },
  },
  plugins: [],
}
