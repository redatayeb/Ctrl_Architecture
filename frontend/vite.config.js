import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
    proxy: {
      '/voters': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/votes': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
      '/results': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      }
    }
  },
})
