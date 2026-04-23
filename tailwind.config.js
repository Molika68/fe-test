/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        border: 'oklch(0.9208 0.0029 255.5078)',
        input: 'oklch(0.9498 0 0)',
        ring: 'oklch(0.5990 0.1927 259.8113)',
        background: 'oklch(0.9911 0 0)',
        foreground: 'oklch(0.1221 0 0)',
        primary: {
          DEFAULT: 'oklch(0.6036 0.2039 257.4689)',
          foreground: 'oklch(1.0000 0 0)',
        },
        secondary: {
          DEFAULT: 'oklch(0.9745 0 0)',
          foreground: 'oklch(0.6036 0.2039 257.4689)',
        },
        destructive: {
          DEFAULT: 'oklch(0.6498 0.1806 24.9016)',
          foreground: 'oklch(1.0000 0 0)',
        },
        muted: {
          DEFAULT: 'oklch(0.9745 0 0)',
          foreground: 'oklch(0.5560 0 0)',
        },
        accent: {
          DEFAULT: 'oklch(0.9498 0 0)',
          foreground: 'oklch(0.6036 0.2039 257.4689)',
        },
        popover: {
          DEFAULT: 'oklch(1.0000 0 0)',
          foreground: 'oklch(0.1221 0 0)',
        },
        card: {
          DEFAULT: 'oklch(1.0000 0 0)',
          foreground: 'oklch(0.1221 0 0)',
        },
      },
      borderRadius: {
        lg: '0.5rem',
        md: 'calc(0.5rem - 2px)',
        sm: 'calc(0.5rem - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [],
}