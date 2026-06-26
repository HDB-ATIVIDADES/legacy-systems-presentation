import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/legacy-systems-presentation/',
  plugins: [tailwindcss()],
  build: {
    outDir: 'dist',
  },
})
