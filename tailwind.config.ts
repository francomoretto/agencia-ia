import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        bg: "#060610",
        bg2: "#0a0a18",
        bg3: "#0f0f20",
      },
      animation: {
        "pulse-dot": "pulse-dot 2s ease infinite",
        "scroll-line": "scroll-line 1.8s ease infinite",
      },
    },
  },
  plugins: [],
};

export default config;
