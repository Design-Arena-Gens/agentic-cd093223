import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'solar-yellow': '#FDB813',
        'solar-orange': '#FF6B35',
        'solar-blue': '#004E89',
        'solar-dark': '#1A1A2E',
      },
    },
  },
  plugins: [],
}
export default config
