/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './vatsom_premium_oils.html',
    './admin-portal.html',
    './portfolio.html'
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#08090B',
        celestialCharcoal: '#141518',
        graphite: '#222428',
        ashGrey: '#77797D',
        antiqueSilver: '#B8BBC0',
        moonlitSilver: '#E0E2E5',
        etherealWhite: '#F2F1ED',
        mutedGold: '#A88743',
        darkChampagne: '#8D7138',
        neonGold: '#FFD34E',
        goldenGlow: '#F4C95D',
        paper: '#f4f1ea',
        paperDark: '#e5dec9',
        paperEdge: '#d6ccb2',
        charcoal: '#121212',
        accentGold: '#c5a059',
        goldBright: '#e5c67b',
        waxRed: '#7c1d1d',
        waxGlow: '#a82424'
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        gothic: ['Cormorant Garamond', 'Cinzel', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    }
  },
  plugins: []
};
