import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Полностью статическая сборка: без внешних запросов и CDN.
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  build: {
    // pdfmake (~850 kB) грузится лениво, только при формировании обновлённого счёта
    chunkSizeWarningLimit: 900,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
