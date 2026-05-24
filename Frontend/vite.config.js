import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api/auth': {
        target: 'http://localhost:5151',
        changeOrigin: true
      },
      '/api/resource1': {
        target: 'http://localhost:5259',
        changeOrigin: true
      },
      '/api/resource2': {
        target: 'http://localhost:5066',
        changeOrigin: true
      }
    }
  }
})
