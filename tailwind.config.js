/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Tahoma", "sans-serif"],
        display: ["Georgia", "Times New Roman", "serif"],
      },
      colors: {
        sand: "#f7eee4",
        coffee: "#3f2b20",
        ember: "#d28a42",
        cream: "#fffaf5",
        ink: "#1d1714",
      },
      boxShadow: {
        soft: "0 22px 80px rgba(29, 23, 20, 0.12)",
        card: "0 14px 36px rgba(43, 29, 21, 0.12)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, rgba(210, 138, 66, 0.25), transparent 30%), radial-gradient(circle at right center, rgba(109, 72, 44, 0.16), transparent 24%), linear-gradient(180deg, #fff9f3 0%, #f3e1cf 100%)",
        "hero-glow-dark":
          "radial-gradient(circle at top left, rgba(210, 138, 66, 0.2), transparent 30%), radial-gradient(circle at right center, rgba(210, 138, 66, 0.08), transparent 20%), linear-gradient(180deg, #171210 0%, #0f0b09 100%)",
      },
    },
  },
  plugins: [],
};
