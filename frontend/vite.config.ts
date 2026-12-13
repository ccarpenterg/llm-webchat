import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'


export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,

    proxy: {
      "/api/copilotkit": {
        target: "http://localhost:4002",
        changeOrigin: true,
      },
    },
  },
});