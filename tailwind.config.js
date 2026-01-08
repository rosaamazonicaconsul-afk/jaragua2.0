/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores personalizadas para o tema histórico de Jaraguá
        'jaragua': {
          brown: '#5e2e1d',
          gold: '#d4af77',
          bg: '#f8f2ec',
          accent: '#7a3d28',
        }
      }
    },
  },
  plugins: [],
}