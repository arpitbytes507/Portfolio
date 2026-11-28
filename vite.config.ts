import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three-core',
              test: /node_modules[\\/]three[\\/]/,
              maxSize: 400 * 1024,
              priority: 30,
            },
            {
              name: 'r3f',
              test: /node_modules[\\/]@react-three[\\/]fiber[\\/]/,
              maxSize: 400 * 1024,
              priority: 20,
            },
            {
              name: 'drei',
              test: /node_modules[\\/]@react-three[\\/]drei[\\/]/,
              maxSize: 400 * 1024,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})
