import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'abui', cssFileName: 'abui' },
    // Vue est fourni par le site qui utilise abui : il ne doit pas être embarqué en double.
    rollupOptions: { external: ['vue'] },
  },
  test: { environment: 'jsdom' },
})
