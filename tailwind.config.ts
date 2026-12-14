import type { Config } from "tailwindcss";

const v = (n: string) => `rgb(var(--c-${n}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: { xs: "400px", sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
    extend: {
      colors: {
        forest: "#064E3B",
        deep: "#063B30",
        night: "#04291F",
        // Theme-aware tokens (light/dark values live in globals.css)
        ivory: v("ivory"),
        cream: v("cream"),
        sage: v("sage"),
        ink: v("ink"),
        card: v("card"),
        heading: v("heading"),
        // Fixed brand colours
        sun: "#F5C518",
        onsun: "#15211D",
        mint: "#DCEBE2",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      maxWidth: { site: "1240px" },
      transitionTimingFunction: { soft: "cubic-bezier(.22,1,.36,1)" },
    },
  },
  plugins: [],
};
export default config;
