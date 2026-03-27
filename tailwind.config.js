module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Unbounded"', 'sans-serif'],
        serif:   ['"Instrument Serif"', 'serif'],
        mono:    ['"Space Mono"', 'monospace'],
      },
      colors: {
        void:    '#050507',
        deep:    '#0d0d12',
        surface: '#15151e',
        muted:   '#1e1e2a',
        border2: '#2a2a38',
        smoke:   '#6b6b80',
        fog:     '#9898a8',
        light:   '#e8e8f0',
        'art-violet':  '#8b5cf6',
        'art-magenta': '#d946ef',
        'art-cyan':    '#22d3ee',
      },
    },
  },
  plugins: [],
}
