import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/nowy-projekt/',
  plugins: [
    tailwindcss(),
  ],
})