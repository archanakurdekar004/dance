import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FFFFFF",
        rosewater: "#FFF2F5",
        "rosewater-deep": "#FFE4EC",
        lotus: "#FF5E8E",
        "lotus-accessible": "#B52754",
        "lotus-hover": "#9E1F47",
        apricot: "#FFAA64",
        "apricot-deep": "#D97E34",
        plum: "#2D262B",
        "plum-muted": "#5C5158",
        "plum-subtle": "#786C74",
        "plum-hairline": "rgba(45, 38, 43, 0.12)",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1440px",
      },
      borderRadius: {
        editorial: "8px",
        frame: "12px",
        subtle: "4px",
        card: "16px",
      },
      transitionDuration: {
        reveal: "600ms",
        ui: "300ms",
      },
      transitionTimingFunction: {
        classical: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
