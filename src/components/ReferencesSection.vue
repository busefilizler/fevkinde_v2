<script setup>
import { ref } from 'vue'
import WaveBand from './WaveBand.vue'
import { logos } from '@/data/logos'

const showAll = ref(false) // yalnızca mobilde etkili
</script>

<template>
  <section id="referans" class="references">
    <div class="wrap">
      <h2>REFERANSLARIMIZ</h2>
      <ul id="logo-listesi" class="logos" :class="{ few: !showAll }">
        <li v-for="logo in logos" :key="logo.name">
          <img
            :src="logo.src"
            :alt="`${logo.name} logosu`"
            :width="logo.width"
            :height="logo.height"
            :style="logo.style"
            loading="lazy"
            decoding="async"
          />
        </li>
      </ul>
      <button
        class="more heavy"
        type="button"
        aria-controls="logo-listesi"
        :aria-expanded="showAll"
        @click="showAll = !showAll"
      >
        {{ showAll ? 'Daha az göster' : 'Tüm markaları göster' }}
      </button>
    </div>
    <WaveBand class="wave-gap" color="#0b0b0b" />
  </section>
</template>

<style scoped>
.references {
  padding-top: clamp(40px, 4.5vw, 84px);
}
.logos {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: clamp(14px, 1.6vw, 30px) clamp(20px, 2.6vw, 46px);
  margin-top: clamp(56px, 6vw, 96px);
}
.logos li {
  position: relative;
  aspect-ratio: 8 / 5;
}
.logos img {
  position: absolute;
  top: 50%;
  left: 50%;
  max-width: none;
}
.more {
  display: none;
}
.wave-gap {
  margin-top: clamp(20px, 2.4vw, 48px);
}
@media (max-width: 1000px) {
  .logos {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}
@media (max-width: 700px) {
  .logos {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px 24px;
  }
  .few li:nth-child(n + 19) {
    display: none;
  }
  .more {
    display: block;
    min-height: 48px;
    margin: 40px auto 0;
    padding: 12px 26px;
    border: 2.5px solid var(--ink);
  }
}
</style>
