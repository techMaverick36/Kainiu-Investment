import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  theme: {
    extend: {
      fontFamily: {
        raleway: ["Raleway", "serif"], // Add a fallback font
        montserrat: ["Montserrat", "sans-serif"],
        playfair: ["Playfair Display", "sans-serif"],
        Roboto_condensed: ["Roboto Condensed", "sans-serif"],
      },
    }, // Customize your theme here
  },
});
