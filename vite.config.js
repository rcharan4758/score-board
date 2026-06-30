import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serves project sites at https://<user>.github.io/<repo>/,
// so every asset path needs the repo name prefixed in production. Locally
// (vite dev) we keep base at '/' so dev server paths stay normal.
const repoBase = '/score-board/'

export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? repoBase : '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'The Score Board — Money Method Tracker',
        short_name: 'Score Board',
        description: 'Community-ranked cash-per-hour methods, ledger style.',
        theme_color: '#1b2b20',
        background_color: '#0f1a13',
        display: 'standalone',
        start_url: repoBase,
        scope: repoBase,
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ],
  server: {
    host: true,
    port: 5173
  }
})
