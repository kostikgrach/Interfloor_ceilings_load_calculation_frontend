import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { readFileSync } from 'node:fs'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const base = env.VITE_BASE_PATH || '/'
  const https = mode === 'https' ? {
    key: readFileSync('.certs/cert.key'),
    cert: readFileSync('.certs/cert.crt'),
  } : undefined
  const proxy = {
    '/api': { target: env.BACKEND_URL || 'http://127.0.0.1:3000', changeOrigin: true },
    '/s3': {
      target: env.S3_URL || 'http://localhost:9090',
      // Host должен совпадать с адресом в подписанном MinIO URL.
      changeOrigin: true,
      rewrite: (path: string) => path.replace(/^\/s3/, ''),
    },
  }
  return {
    base,
    plugins: [react(), VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png'],
      manifest: {
        id: base,
        name: 'Перекрытия — каталог нагрузок',
        short_name: 'Перекрытия',
        description: 'Каталог нагрузок на междуэтажные перекрытия',
        lang: 'ru',
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#313131',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Кэшируем приложение и локальные mock-медиа; API и подписанные S3 URL — только сеть.
        globPatterns: ['**/*.{js,css,html,png,svg,webp,jpg,mp4}'],
        navigateFallback: `${base}index.html`,
        navigateFallbackDenylist: [/^\/api(?:\/|$)/, /^\/s3(?:\/|$)/],
      },
    })],
    server: { host: '0.0.0.0', port: https ? 5443 : 5173, strictPort: true, https, proxy },
    preview: { host: '0.0.0.0', port: https ? 5443 : 4173, strictPort: true, https, proxy },
  }
})
