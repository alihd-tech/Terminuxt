/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue"
  ],
  theme: {
    extend: {
      fontFamily: {
        'mono': ['Fira Code', 'JetBrains Mono', 'Source Code Pro', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', 'monospace'],
        'fira-code': ['Fira Code', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', 'monospace'],
        'jetbrains-mono': ['JetBrains Mono', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', 'monospace'],
        'source-code-pro': ['Source Code Pro', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', 'monospace'],
        'sf-mono': ['SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', 'monospace'],
        'monaco': ['Monaco', 'SF Mono', 'Inconsolata', 'Roboto Mono', 'Consolas', 'Courier New', 'monospace'],
        'consolas': ['Consolas', 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', 'Courier New', 'monospace'],
      },
      colors: {
        terminal: {
          bg: {
            primary: '#0d1117',
            secondary: '#161b22',
            tertiary: '#21262d',
            glass: 'rgba(13, 17, 23, 0.8)'
          },
          border: {
            primary: '#30363d',
            secondary: '#21262d',
            accent: '#58a6ff'
          },
          text: {
            primary: '#f0f6fc',
            secondary: '#8b949e',
            muted: '#6e7681',
            accent: '#58a6ff'
          },
          colors: {
            green: '#7ee787',
            blue: '#58a6ff',
            purple: '#a5a2ff',
            pink: '#ff7eb6',
            orange: '#ffa657',
            red: '#ff7b72',
            yellow: '#f2cc60',
            cyan: '#39d0d6'
          }
        },
        themes: {
          matrix: {
            bg: '#000000',
            primary: '#00ff00',
            secondary: '#008800',
            accent: '#00aa00'
          },
          cyberpunk: {
            bg: '#0a0a0a',
            primary: '#ff00ff',
            secondary: '#00ffff',
            accent: '#ffff00'
          },
          ocean: {
            bg: '#001122',
            primary: '#00aaff',
            secondary: '#0088cc',
            accent: '#66ccff'
          },
          sunset: {
            bg: '#1a0a00',
            primary: '#ff6600',
            secondary: '#cc4400',
            accent: '#ff9944'
          }
        }
      },
      animation: {
        'cursor-blink': 'cursor-blink 1s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        'cursor-blink': {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' }
        },
        'glow': {
          'from': { textShadow: '0 0 5px currentColor, 0 0 10px currentColor' },
          'to': { textShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor' }
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}