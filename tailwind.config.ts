import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mesh: {
          bg: "#0D0E10",
          surface: "#181A1F",
          text: "#F4F2EE",
          text2: "#9A9DA3",
          accent: "#E85B3A",
          accent2: "#FFB36C",
          cool1: "#3A5DAE",
          cool2: "#6D8BE3",
          border: "#1C1E23",
        },
      },
      borderRadius: {
        brand: "1rem", // ~rounded-2xl
      },
    },
  },
  plugins: [],
};

export default config;
