/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          morocco: "#0E4D3B",
          deep: "#083327",
          soft: "#176B53",
          mist: "#E6F0EC",
        },
        terracotta: {
          DEFAULT: "#B84A39",
          deep: "#8F3426",
          light: "#D06B5B",
          mist: "#F8ECE9",
        },
        brass: {
          DEFAULT: "#C69749",
          deep: "#9E7430",
          light: "#E2BE79",
          mist: "#F8F1E1",
        },
        ivory: {
          DEFAULT: "#FBF7F0",
          surface: "#FFFDF9",
          sand: "#F2EADF",
          border: "#E3D7C5",
        },
        majorelle: {
          DEFAULT: "#1A4EC7",
          deep: "#12378F",
          light: "#3B6CE2",
          mist: "#E8EEFB",
        },
        cedar: {
          DEFAULT: "#1F2421",
          muted: "#5C584F",
          soft: "#8A8378",
        },
      },
      fontFamily: {
        "ar-display": ["'Reem Kufi'", "'Aref Ruqaa'", "'Amiri'", "serif"],
        "ar-body": ["'Cairo'", "'Noto Kufi Arabic'", "sans-serif"],
        "ar-classic": ["'Amiri'", "serif"],
        "lat-display": ["'Marhey'", "'Rakkas'", "serif"],
        "lat-body": ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        tifinagh: ["'Noto Sans Tifinagh'", "'Plus Jakarta Sans'", "sans-serif"],
      },
      boxShadow: {
        morocco: "0 10px 30px -10px rgba(14, 77, 59, 0.14)",
        "morocco-lg": "0 20px 50px -18px rgba(14, 77, 59, 0.22)",
        brass: "0 8px 24px -8px rgba(198, 151, 73, 0.35)",
      },
      borderRadius: {
        arch: "50% 50% 12px 12px / 22% 22% 12px 12px",
      },
    },
  },
  plugins: [],
};

export default config;
