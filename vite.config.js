import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// usando base relativa pra nao quebrar os caminhos qnd subir no github pages
export default defineConfig({
  plugins: [react()],
  base: './',
})
