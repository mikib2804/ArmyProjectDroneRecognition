import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://192.168.1.137/setMethods',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      '/ws': {
        target: 'ws://192.168.1.137/',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/socket.io/, '')
      },
    }, 
  } ,
  plugins: [react()],
})
