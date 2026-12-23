<script setup>
import TitleMark from './TitleMark.vue'
import WaveBand from './WaveBand.vue'
import puzzle from '@/assets/marka-ajans-is-birligi.webp'
</script>

<template>
  <section id="neden" class="why">
    <div class="wrap">
      <h2>
        <span>NEDEN BİZLE{{ ' ' }}</span
        ><span class="indent">ÇALIŞMALISINIZ</span>
        <TitleMark class="question" text="???" />
      </h2>
      <div class="grid">
        <div class="copy">
          <p>
            Markaların dijital ve etkileşimli dünyada sadece var olmasını sağlamakla kalmayıp,
            markaya özel detayları öne çıkararak lider konuma gelmelerine öncülük ediyoruz.
          </p>
          <p class="heavy">
            Fevkinde'nin özünde; markanın ne istediğini tam olarak kavrayabilmek iddiası yatar.
          </p>
        </div>
        <img
          class="puzzle"
          :src="puzzle"
          alt="Marka ve reklam ajansı iş birliğini simgeleyen, yapboz parçalarını birleştiren iki el"
          width="996"
          height="644"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
    <WaveBand class="wave-gap" />
  </section>
</template>

<style scoped>
.why {
  position: relative;
  overflow: hidden;
  padding-top: clamp(84px, 9vw, 160px);
  background: var(--green);
}
.question {
  top: -0.5em;
  right: -0.1em;
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 5vw;
  align-items: center;
  margin-top: clamp(48px, 5vw, 84px);
}
.copy {
  font-size: clamp(18px, 1.75vw, 27px);
}
.copy .heavy {
  margin-top: 1.2em;
}
.puzzle {
  width: 100%;
}
.wave-gap {
  margin-top: clamp(20px, 2vw, 40px);
}
@media (max-width: 700px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .puzzle {
    order: -1;
  }
}
</style>
