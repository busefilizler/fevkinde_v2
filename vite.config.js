import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Sayfa yalnızca kendi dosyalarını çalıştırabilir; dışarıdan sadece YouTube oynatıcısı açılır.
// Yeni bir dış servis (analitik, harita vb.) eklenirse adresi buraya da yazılmalı.
const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  // Hazır HTML'deki style="..." özellikleri (logo ölçüleri, menü renkleri)
  "style-src-attr 'unsafe-inline'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  'frame-src https://www.youtube-nocookie.com',
  "base-uri 'none'",
  "form-action 'none'"
].join('; ')

// Geliştirme sunucusu satır içi stil kullandığı için yalnızca build çıktısına eklenir.
const cspMeta = {
  name: 'csp-meta',
  apply: (_, { command, isSsrBuild }) => command === 'build' && !isSsrBuild,
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
      injectTo: 'head-prepend'
    }
  ]
}

export default defineConfig({
  plugins: [vue(), cspMeta],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    target: 'es2020',
    // Küçük görseller JS'e gömülmesin; logolar ancak ekrana yaklaşınca insin.
    assetsInlineLimit: 0
  }
})
