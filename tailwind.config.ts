import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",
        secondary: "#2E7D32",
        background: "#FAFAFA",
        text: "#111111",
        card: "#FFFFFF",
        accent: "#F59E0B",
        bjp: "#FF9933",
        inc: "#19AAED",
        aap: "#0066A4",
        tmc: "#20C646",
        sp: "#FF2222",
        others: "#888888",
        nda: "#FF9933",
        india: "#19AAED"
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
};
export default config;
