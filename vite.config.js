import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/Portfolio-ReactJS"
  api_key: process.env.api_key || "243398ad4e43207516f6cd322029a285"
})
