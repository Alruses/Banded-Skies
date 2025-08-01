import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
    server: { cors: true }, // Needed for new local dev
    plugins: [
        react(),
        tailwindcss(),
    ],
    build: {
        target: 'esnext',
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.html'),
            progressbar: path.resolve(__dirname, "pages/progressbar.html"),
            shop: path.resolve(__dirname, "pages/shop.html"),
            fish: path.resolve(__dirname, "pages/fishing.html")
          }
        }
      }
})