// Sayfanın içeriğini dist/index.html içine yazar. Böylece arama motorları ve
// link önizlemeleri JavaScript çalıştırmadan tüm metni ve görselleri görür.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { render } from '../.ssr/entry-server.js'

const MARK = '<!--app-html-->'
const page = readFileSync('dist/index.html', 'utf8')
if (!page.includes(MARK)) throw new Error(`index.html içinde ${MARK} bulunamadı`)

const html = await render()
const missing = [...html.matchAll(/src="(\/[^"]+)"/g)].filter(
  ([, src]) => !existsSync(`dist${src}`)
)
if (missing.length) throw new Error(`Eksik dosya: ${missing.map((m) => m[1]).join(', ')}`)

writeFileSync(
  'dist/index.html',
  page.replace(MARK, () => html)
)
rmSync('.ssr', { recursive: true })
console.log(`Hazır HTML yazıldı (${Math.round(html.length / 1024)} KB)`)
