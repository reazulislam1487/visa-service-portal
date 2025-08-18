/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2F855A", // Forest Green
        secondary: "#A0DAB6", // Sage Green
        accent: "#F6C26B", // Golden Sun
        background: "#F9F9F6", // Soft Off-White
        textPrimary: "#2D3748", // Deep Charcoal
        textSecondary: "#718096", // Gray
        error: "#E53E3E", // Soft Red
        success: "#38A169", // Emerald
      },
    },
  },
  plugins: [],
};
