import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path';
import { splitVendorChunkPlugin } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), splitVendorChunkPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'spline': ['@splinetool/react-spline'],
          'framer': ['framer-motion'],
          'vendor': ['react', 'react-dom', 'react-router-dom']
        }
      }
    },
    chunkSizeWarningLimit: 1000,
    sourcemap: false,
    target: 'esnext'
  },
  optimizeDeps: {
    include: ['@splinetool/react-spline', 'framer-motion']
  },
  server: {
    headers: {
      'Cache-Control': 'public, max-age=31536000',
    }
  }
})
