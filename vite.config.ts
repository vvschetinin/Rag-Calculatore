import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import path from 'path'
import { defineConfig } from 'vite'

const aliases = {
  '@': fileURLToPath(new URL('./src', import.meta.url)),
  '@scss': fileURLToPath(new URL('./src/assets/scss', import.meta.url)),
}

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig(({ mode }) => ({
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(root, 'index.html'),
      },
    },
  },
  resolve: {
    alias: aliases,
  },
  plugins: [vue()],
  css: {
    postcss: './postcss.config.js',
    // devSourcemap удалён отсюда
  },
  dev: {
    sourcemap: {
      css: mode === 'development',
    },
  },
}))
