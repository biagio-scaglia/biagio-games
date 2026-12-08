import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE_PATH: la cartella in cui il sito viene servito. Su GitHub Pages è il nome della
// repo (/biagio-games/). Per un'anteprima in una cartella qualunque: BASE_PATH=./
export default defineConfig({
  base: process.env.BASE_PATH ?? "/biagio-games/",
  plugins: [react()],
});
