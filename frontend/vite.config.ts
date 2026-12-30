import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  // Each address is its own page, so it has its own title for search engines. Both start the same app.
  build: { rollupOptions: { input: ['index.html', 'measurements.html', 'privacy.html', 'terms.html'] } },
  server: { port: 3001 },
})
