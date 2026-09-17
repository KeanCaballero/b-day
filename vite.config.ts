import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs: the built site works on GitHub Pages under any repository name
  // (https://<user>.github.io/<repo>/) as well as at a domain root.
  base: './',
  plugins: [react()],
  build: {
    // Keep the photos and songs as real files instead of inlining anything.
    assetsInlineLimit: 0,
  },
})
