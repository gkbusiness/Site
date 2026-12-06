import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Keep this in sync with the GitHub repository name.
export default defineConfig({
  plugins: [react()],
  base: '/digital-agency-business-os/',
})
