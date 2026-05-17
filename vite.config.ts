import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // User site https://<user>.github.io/ is served from repo root — keep assets at /
  base: '/',
  plugins: [react()],
})
