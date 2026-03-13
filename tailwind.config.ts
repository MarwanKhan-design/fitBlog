import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      colors: {
        brand: {
          orange: "#FF4D00",
          dark: "#0A0A0A",
          muted: "#1A1A1A",
          gray: "#6B6B6B",
          light: "#F5F2EE",
        },
      },
    },
  },
  plugins: [],
};
export default config;
