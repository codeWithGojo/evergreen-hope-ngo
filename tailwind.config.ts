import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: { xs: "400px", sm: "640px", md: "768px", lg: "1024px", xl: "1280px" },
    extend: {
      colors: {
        forest: "#064E3B",
        deep: "#063B30",
        night: "#04291F",
        ivory: "#FFFDF3",
        cream: "#F8F6EA",
        sage: "#DCEBE2",
        sun: "#F5C518",
        ink: "#15211D",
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
