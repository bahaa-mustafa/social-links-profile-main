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
        // Modern gradient colors
        purple: {
          primary: "#8B5CF6",
          dark: "#6D28D9",
        },
        blue: {
          primary: "#3B82F6",
          dark: "#2563EB",
        },
        pink: {
          primary: "#EC4899",
          dark: "#DB2777",
        },
        cyan: {
          primary: "#06B6D4",
          dark: "#0891B2",
        },
        teal: {
          primary: "#14B8A6",
          dark: "#0D9488",
        },
        // Keep old colors for compatibility
        "green-color": "hsl(75, 94%, 57%)",
        "gray-700": "hsl(0, 0%, 20%)",
        "gray-800": "hsl(0, 0%, 12%)",
        "gray-900": "hsl(0, 0%, 8%)",
      },
      fontSize: {
        "body": "0.875rem",
        "heading": "1.375rem",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "gradient-hero": "linear-gradient(135deg, #8B5CF6 0%, #3B82F6 50%, #EC4899 100%)",
        "gradient-purple-blue": "linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)",
        "gradient-blue-pink": "linear-gradient(135deg, #3B82F6 0%, #EC4899 100%)",
        "gradient-cyan-teal": "linear-gradient(135deg, #06B6D4 0%, #14B8A6 100%)",
      },
      animation: {
        "gradient": "gradient 15s ease infinite",
        "fade-in": "fadeIn 0.6s ease-in",
        "slide-up": "slideUp 0.6s ease-out",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        gradient: {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(139, 92, 246, 0.5), 0 0 10px rgba(139, 92, 246, 0.3)" },
          "100%": { boxShadow: "0 0 20px rgba(139, 92, 246, 0.8), 0 0 30px rgba(139, 92, 246, 0.5)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

