import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base:'./' keeps all asset paths relative, so the build works on
// GitHub Pages project pages (username.github.io/Furniture/) with zero config.
export default defineConfig({
  base: './',
  plugins: [react()],
})
