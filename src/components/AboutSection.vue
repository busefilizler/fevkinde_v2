<script setup>
import people from '@/assets/fevkinde-ajans-ekibi.webp'
</script>

<template>
  <section id="hakkimizda" class="section">
    <div class="wrap about">
      <h2>
        <span>SINIRLARA MEYDAN{{ ' ' }}</span
        ><span class="indent">OKUMA HEDEFİ</span>
      </h2>
      <div class="copy">
        <p>
          Stratejik uzmanlık. Orijinal düşünme. Ödüllü uygulama. Hepsini bir araya getirdiğinizde
          işletmenizi diğerlerinden farklı kılacak yaratıcı bir ajansa sahip olursunuz.
        </p>
        <p class="heavy">İşte tam da bu yüzden sonu olmayan bir yolculuktayız!</p>
      </div>
      <div class="people">
        <img
          :src="people"
          alt="Fevkinde Ajans: renkli gözlüklü iki kişi coşkuyla havayı işaret ediyor"
          width="1559"
          height="1375"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  position: relative;
  overflow: hidden;
}
.about {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 0 4vw;
  align-items: center;
  padding-top: clamp(36px, 5vw, 84px);
}
h2 {
  z-index: 1;
  grid-column: 1 / -1;
  white-space: nowrap;
}
.copy {
  max-width: 34em;
  padding-block: clamp(48px, 6vw, 100px);
}
.copy .heavy {
  margin-top: 1.1em;
}
/* Ekip fotoğrafı, arkasında sarı daire ve noktalı daire */
.people {
  position: relative;
  align-self: end;
  margin-top: -9vw;
}
.people img {
  position: relative;
  z-index: 1;
}
.people::before,
.people::after {
  position: absolute;
  aspect-ratio: 1;
  border-radius: 50%;
  content: '';
}
.people::before {
  bottom: -20%;
  left: 13%;
  width: 78%;
  background: var(--yellow);
}
.people::after {
  right: -6%;
  bottom: 6%;
  width: 36%;
  background: radial-gradient(var(--ink) 1.4px, transparent 1.7px) 50% 50% / 11px 11px;
  opacity: 0.75;
}
@media (min-width: 701px) and (max-width: 1100px) {
  .about {
    grid-template-columns: 1fr 1.08fr;
    padding-top: 7vw;
  }
  h2 {
    font-size: 9.4vw;
  }
  .copy {
    padding-block: 9vw 7vw;
    font-size: clamp(17px, 2.3vw, 23px);
  }
  .people {
    margin-top: -1vw;
  }
}
@media (max-width: 700px) {
  .about {
    grid-template-columns: 1fr;
    padding-top: 28px;
  }
  .copy {
    padding: clamp(40px, 9vw, 60px) 0 28px;
  }
  .people {
    width: 94%;
    margin: 0 auto;
  }
}
</style>
