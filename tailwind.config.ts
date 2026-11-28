import type { Config } from 'tailwindcss';

// CRRY design tokens: "Dispatch". See brand-dna.md.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        graphite: { DEFAULT: '#121317', 2: '#1C1E24', 3: '#2A2D35' }, // night shift: dominant dark
        signal: { DEFAULT: '#D4FF3A', dim: '#B8E01F' }, // hi-vis lime: action and status (text on it is graphite)
        radio: { DEFAULT: '#5B47FF', deep: '#4433D6' }, // radio violet: links and highlights on paper
        paper: '#F1F1EB',
        steel: '#5E636E',
        rule: '#D6D6CE',
      },
      fontFamily: {
        display: ['Unbounded', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '80rem' },
    },
  },
  plugins: [],
} satisfies Config;
