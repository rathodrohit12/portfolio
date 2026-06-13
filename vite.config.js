import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works on any GitHub Pages subpath
// (e.g. https://<user>.github.io/<repo>/) as well as a custom domain.
export default defineConfig({
  base: './',
  plugins: [react()],
})
