import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Same-origin API calls in dev, mirroring CloudFront's /api/* routing in production
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
