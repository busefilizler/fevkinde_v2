# Fevkinde Ajans

fevkinde.com.tr sitesinin kaynak kodu (Vue 3 + Vite).

```sh
npm install
npm run dev      # geliştirme
npm run build    # dist/ klasörüne canlı sürüm
npm run preview  # canlı sürümü bilgisayarda dene
npm run format   # kod biçimlendirme
```

## Nereden ne değişir?

- Menü, hizmetler, videolar, sosyal medya linkleri, footer kelimeleri: `src/data/site.js`
- Referans logoları: görsel `src/assets/logolar/marka-adi-logo.webp`, listesi `src/data/logos.js`
- Telefonda dönen hesaplar: görsel `src/assets/telefon/`, listesi `src/components/PhoneShowcase.vue`
- Renkler ve yazı tipleri: `src/styles/main.css`

## Yayına alma

1. `npm run build`
2. `dist/` klasörünün **içindekileri** sunucudaki site klasörüne yükleyin.
3. Bir kez: `deploy/nginx-guvenlik.conf` içindeki satırları Plesk'e ekleyin.

Dışarıdan bir servis (Google Analytics, harita vb.) eklenirse adresi `vite.config.js` içindeki `CSP`
listesine de yazılmalı, yoksa tarayıcı engeller.
