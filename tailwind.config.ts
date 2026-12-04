import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        display: [
          'Sora',
          'Inter',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'Menlo',
          'monospace',
        ],
      },
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.03em', fontWeight: '800' }],
        'section': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'card-title': ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.01em', fontWeight: '600' }],
        'eyebrow': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.1em', fontWeight: '700' }],
        'telemetry': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.06em', fontWeight: '500' }],
        'kpi': ['2.5rem', { lineHeight: '1', letterSpacing: '-0.025em', fontWeight: '800' }],
      },
    },
  },
  plugins: [],
};

export default config;
