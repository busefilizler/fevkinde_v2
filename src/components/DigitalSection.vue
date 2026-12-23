<script setup>
import PhoneShowcase from './PhoneShowcase.vue'
import TitleMark from './TitleMark.vue'
import WaveBand from './WaveBand.vue'
import { DIGITAL_SERVICES } from '@/data/site'
import grid from '@/assets/kareli-desen.webp'
</script>

<template>
  <section id="digital" class="digital">
    <div class="stage">
      <div class="heading">
        <h2>
          <span class="indent">DIGITAL{{ ' ' }}</span
          ><span>MARKETING</span><TitleMark />
        </h2>
      </div>
      <PhoneShowcase />
    </div>
    <div class="wrap details">
      <div class="services">
        <p class="lead">
          Dijital dünya ile entegre iletişim ve tasarım stratejilerimizle markanızı "marka"
          yapıyoruz!
        </p>
        <ul class="tags">
          <li v-for="service in DIGITAL_SERVICES" :key="service">{{ service }}</li>
        </ul>
      </div>
      <div class="chat">
        <img class="grid-art" :src="grid" alt="" width="366" height="366" loading="lazy" />
        <p class="ask">Ne zaman?</p>
        <p class="answer">Şimdi!</p>
      </div>
    </div>
    <WaveBand />
  </section>
</template>

<style scoped>
.digital {
  position: relative;
  overflow: hidden;
  background: var(--teal);
}
.stage {
  position: relative;
  padding-top: clamp(56px, 6.5vw, 124px);
}
.heading {
  position: absolute;
  top: 25%;
  left: var(--gutter);
  z-index: 2;
}
.details {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 6vw;
  align-items: center;
  padding-top: clamp(24px, 3vw, 48px);
  padding-bottom: clamp(20px, 2vw, 36px);
}
.services {
  display: grid;
  gap: clamp(26px, 2.6vw, 44px);
}
.lead {
  max-width: 26em;
  font-size: clamp(20px, 2.3vw, 36px);
  line-height: 1.35;
  text-wrap: balance;
}
.chat {
  position: relative;
  display: grid;
  gap: 18px;
  font-size: clamp(20px, 2.1vw, 32px);
}
.chat p {
  position: relative;
  width: min(78%, 360px);
  padding: 0.45em 1em;
  border: 2.5px solid var(--ink);
  border-radius: 32px;
  text-align: center;
}
.chat .ask {
  justify-self: end;
  border-bottom-right-radius: 4px;
  background: #00fc00;
}
.chat .answer {
  border-bottom-left-radius: 4px;
  background: #fff;
}
.chat .grid-art {
  top: -50%;
  right: -4%;
  width: 62%;
}
@media (max-width: 700px) {
  .stage {
    padding-top: 64px;
  }
  .heading {
    position: relative;
    top: 0;
    width: fit-content;
    margin-bottom: 44px;
  }
  .details {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .chat .grid-art {
    top: 4px;
    right: 0;
    width: 38%;
  }
}
</style>
