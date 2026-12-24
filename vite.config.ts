import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Relative base so the build works on GitHub Pages under /<repo>/ as well as
// locally and on any other static host.
export default defineConfig({
  base: './',
  plugins: [react()],
})
