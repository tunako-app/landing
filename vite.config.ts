import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The site is served at https://tunako-app.github.io/landing/, so every asset path lives under
// /landing/. BASE_PATH overrides it (for a custom domain it would be "/").
export default defineConfig({
  base: process.env.BASE_PATH ?? '/landing/',
  plugins: [react(), tailwindcss()],
})
