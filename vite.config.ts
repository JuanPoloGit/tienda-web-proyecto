import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' => rutas relativas.
// El build funciona igual servido desde la raíz de un dominio o desde una
// subcarpeta, sin tener que tocar esta configuración.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
