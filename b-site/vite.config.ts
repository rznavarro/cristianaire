import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Salida estática para servir bajo https://cristianaire.cl/b/
export default defineConfig({
  // En Vercel el sitio vive en la raíz; en cristianaire.cl se publica bajo /b/
  base: process.env.VERCEL ? '/' : '/b/',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
})
