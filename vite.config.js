import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En GitHub Pages la app vive en /<nombre-del-repo>/; la ruta llega por BASE_PATH desde el workflow.
// https://vitejs.dev/config/
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  test: { environment: 'node' },
})
