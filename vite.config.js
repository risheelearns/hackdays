import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createApiMiddleware } from './server/index.js'

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'api-server',
      configureServer(server) {
        server.middlewares.use(createApiMiddleware())
      }
    }
  ],
  server: {
    port: 3000,
    open: true
  }
})
