import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        sand: "#f6efe5",
        linen: "#fcf8f2",
        brass: "#b98a49",
        moss: "#29463d",
        wine: "#7f2f2f",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(21, 26, 24, 0.14)",
        soft: "0 18px 50px rgba(40, 32, 18, 0.10)",
      },
      backgroundImage: {
        "brand-radial":
          "radial-gradient(circle at top left, rgba(185,138,73,0.25), transparent 36%), radial-gradient(circle at bottom right, rgba(41,70,61,0.18), transparent 28%)",
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s ease-out both",
        shimmer: "shimmer 2.4s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
