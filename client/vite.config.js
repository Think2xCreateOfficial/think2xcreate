import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    }
  },
  css: {
    transformer: 'esbuild',
    minify: true
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: './index.html'
      },
      output: {
        manualChunks(id) {
          const normalizedId = id.replace(/\\/g, '/');
          if (normalizedId.includes('node_modules/jspdf')) {
            return 'vendor-jspdf';
          }
          if (normalizedId.includes('node_modules/framer-motion')) {
            return 'vendor-framer';
          }
          if (normalizedId.includes('node_modules/gsap')) {
            return 'vendor-gsap';
          }
          if (normalizedId.includes('node_modules/lucide-react') || normalizedId.includes('node_modules/react-icons')) {
            return 'vendor-icons';
          }
          if (
            normalizedId.includes('node_modules/react') ||
            normalizedId.includes('node_modules/react-dom') ||
            normalizedId.includes('node_modules/react-router-dom') ||
            normalizedId.includes('node_modules/react-helmet-async')
          ) {
            return 'vendor-react';
          }
        }
      }
    }
  }
})