/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Deep ink + aqua + iris: vivid enough for motion, restrained enough for content.
      colors: {
        cyan: {
          100: "#d9fffb",
          200: "#a6fff5",
          300: "#65f5e2",
          400: "#32dbc8",
          500: "#1bb7aa",
        },
        emerald: {
          300: "#ffc0d1",
          400: "#ff7f9f",
        },
        neon: "var(--color-neon)",
        accent: "var(--color-accent)",
      },
    },
  },
  plugins: [],
}
