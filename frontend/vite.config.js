import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Browser requests to /api/* are forwarded to the FastAPI backend and the
// "/api" prefix is stripped, so "/api/health" reaches "/health" on the backend.
const backendProxy = {
  '^/api/': {
    target: 'http://127.0.0.1:8000',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, ''),
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react()],
  server: {
    proxy: backendProxy,
  },
  // `vite preview` does not use server.proxy, so it is configured separately.
  preview: {
    proxy: backendProxy,
  },
})
