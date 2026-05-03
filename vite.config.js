import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', // Allow access from any device on the network
    port: 5173,      // Specify port
    strictPort: true, // Don't try other ports if 5173 is occupied
    open: false,     // Don't auto-open browser
  },
  preview: {
    host: '0.0.0.0',
    port: 5173,
  },
})
