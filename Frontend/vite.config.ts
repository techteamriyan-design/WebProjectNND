import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: false,
    allowedHosts: ['localhost', '.vercel.run'],
    middlewareMode: false,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
