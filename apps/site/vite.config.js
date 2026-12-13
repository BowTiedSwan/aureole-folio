import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  build:{rollupOptions:{input:{home:'index.html',manual:'docs.html',examples:'examples.html'}}}
})
