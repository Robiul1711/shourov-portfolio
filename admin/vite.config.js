import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const api = 'http://localhost:5001'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5184, strictPort: true, proxy: { '/api': api, '/uploads': api } },
})
