/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "brand-brown": "#33302E",
        "brand-light-brown": "#44403C",
        "brand-sidebar-hover": "#57534E",
        "brand-primary": "#F0763D", // Example accent color from badges
      },
    },
  },
  plugins: [],
};
