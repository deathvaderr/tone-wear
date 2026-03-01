export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        float: "float 12s linear infinite",
        fadeIn: "fadeIn 1s ease forwards",
      },
      keyframes: {
        float: {
          "0%": { transform: "translateY(100vh)", opacity: "0" },
          "100%": { transform: "translateY(-10vh)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};