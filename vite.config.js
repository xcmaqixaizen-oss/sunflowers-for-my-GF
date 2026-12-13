import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base "./" membuat build tetap jalan di GitHub Pages subfolder, Netlify,
// Vercel, maupun dibuka langsung dari folder lokal.
export default defineConfig({
  base: "./",
  plugins: [react()],
})

