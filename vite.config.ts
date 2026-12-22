import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages subpath; override with VITE_BASE_PATH for custom domains/deploy targets.
  base: process.env.VITE_BASE_PATH || '/Nalar-Roestery/',
  plugins: [
    tailwindcss(),
    react()
  ],
})
