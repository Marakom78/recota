import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command }) => ({
  plugins: [vue()],

  base: command === 'build' ? '/recota/' : '/',

  server: {
    port: 5173
  },

  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
}))