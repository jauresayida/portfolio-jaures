import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base '/' : nécessaire car le site existe en deux pages (/ et /en/), qui chargent les mêmes fichiers.
// Cloudflare Pages, Netlify et Vercel servent le site à la racine, donc rien d'autre à régler.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})