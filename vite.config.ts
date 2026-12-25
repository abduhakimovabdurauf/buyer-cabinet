import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    // Тестируем чистые функции, поэтому DOM не нужен.
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
