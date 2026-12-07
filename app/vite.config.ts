import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const root = resolve(import.meta.dirname, '..')

export default defineConfig({
  root,
  base: '/Tassula-website/',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        main: resolve(root, 'index.html'),
        adoption: resolve(root, 'about.html'),
        contact: resolve(root, 'contact.html'),
        animals: resolve(root, 'listing/index.html'),
      },
    },
  },
})