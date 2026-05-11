import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: "#D0ACFF",
          DEFAULT: "#9638FF", // Usando apenas 'bg-brand' ou 'text-brand' ele puxa essa cor
          dark: "#3E0672",
        },
        content: {
          white: "#FFFFFF",
          black: "#000000",
          primary: "#FFFFFF",
          secondary: "#E6E6E6",
        },
        background: {
          primary: "#1A1A1A",
          secondary: "#333333",
        },
        outline: {
          primary: "#808080",
          secondary: "#999999",
        },
      },
      fontFamily: {
        aero: ['var(--font-at-aero)', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;