import type { Config } from "tailwindcss";

const v = (n: string) => `rgb(var(--c-${n}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: { xs: "400px", sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
    extend: {
      colors: {
        forest: "#064C39",
        deep: "#063A2C",
        night: "#04271E",
        // Theme-aware tokens (light/dark values live in globals.css)
        ivory: v("ivory"),
        cream: v("cream"),
        sage: v("sage"),
        ink: v("ink"),
        card: v("card"),
        heading: v("heading"),
        // Fixed brand colours
        sun: "#F5C518",
        onsun: "#12211D",
        mint: "#D7EAE5",
      },
      fontFamily: {
        // Serif face swaps with the theme (see --font-serif in globals.css)
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["Manrope", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      maxWidth: { site: "1240px" },
      // Shadows are tinted with the brand hue, never neutral grey
      boxShadow: {
        lift: "0 24px 50px -28px rgb(4 39 30 / .45)",
        float: "0 18px 40px -16px rgb(4 39 30 / .55)",
        sun: "0 14px 32px -14px rgb(214 160 0 / .75)",
      },
      transitionTimingFunction: { soft: "cubic-bezier(.22,1,.36,1)" },
    },
  },
  plugins: [],
};
export default config;
