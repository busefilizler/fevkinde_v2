<script setup>
import { ref } from 'vue'
import WaveBand from './WaveBand.vue'
import { useReducedMotion } from '@/composables/useReducedMotion'
import grid from '@/assets/kareli-desen.webp'
import pen from '@/assets/yaratici-tasarim-kalem-ucu.webp'
import thread from '@/assets/karisik-ipi-cozen-eller.webp'
import stairs from '@/assets/basari-merdiveni.webp'
import eye from '@/assets/goz-cizimi.webp'

const scroller = ref(null)
const reduced = useReducedMotion()

function move(step) {
  const el = scroller.value
  const count = el.children.length
  const current = Math.round(el.scrollLeft / el.clientWidth)
  el.scrollTo({
    left: ((current + step + count) % count) * el.clientWidth,
    behavior: reduced.value ? 'auto' : 'smooth'
  })
}
</script>

<template>
  <section id="ust" class="hero" aria-label="Öne çıkanlar">
    <div ref="scroller" class="slides" tabindex="0" role="group" aria-label="Slaytlar">
      <div class="slide s1">
        <div class="inner">
          <img class="grid-art g1" :src="grid" alt="" width="366" height="366" />
          <img class="grid-art g2" :src="grid" alt="" width="366" height="366" />
          <h1 class="title">
            <span>CREATIVE{{ ' ' }}</span
            ><span class="indent">ADVERTISING{{ ' ' }}</span
            ><span>AGENCY</span>
          </h1>
          <img
            class="pic"
            :src="pen"
            alt="Yaratıcı reklam tasarımını simgeleyen kalem ucu çizimi"
            width="584"
            height="510"
            fetchpriority="high"
          />
        </div>
      </div>
      <div class="slide s2">
        <div class="inner single">
          <img class="grid-art g1" :src="grid" alt="" width="366" height="366" />
          <img class="grid-art g2" :src="grid" alt="" width="366" height="366" />
          <div class="text">
            <p class="title big">"DEMİŞTİK"</p>
            <p class="heavy second">DEMEYİ SEVMİYORUZ!</p>
            <p class="sub">Burada kötü sürprizlere yer yok!</p>
          </div>
        </div>
      </div>
      <div class="slide s3">
        <div class="inner">
          <img class="grid-art g1" :src="grid" alt="" width="366" height="366" />
          <div class="text">
            <p class="title">
              <span>OLSA OLSA{{ ' ' }}</span
              ><span class="indent">"FEVKİNDE"{{ ' ' }}</span
              ><span>OLUR!!</span>
            </p>
            <p class="sub">Başarı asla tesadüf olamaz!</p>
          </div>
          <img
            class="pic"
            :src="stairs"
            alt="Başarı merdiveninin tepesinde kollarını kaldıran kişi"
            width="597"
            height="707"
            loading="lazy"
          />
        </div>
      </div>
      <div class="slide s4">
        <div class="inner">
          <img class="grid-art g1" :src="grid" alt="" width="366" height="366" />
          <div class="text">
            <p class="title">
              <span class="indent">ZOR YOKTUR{{ ' ' }}</span
              ><span>İMKANSIZ{{ ' ' }}</span
              ><span class="indent">ZAMAN ALIR</span>
            </p>
            <p class="sub">Olmazlar itina ile oldurulur!</p>
          </div>
          <img
            class="pic"
            :src="thread"
            alt="Karışık bir ip yumağını çözen iki el"
            width="601"
            height="807"
            loading="lazy"
          />
        </div>
      </div>
      <div class="slide s5">
        <div class="inner">
          <img class="grid-art g1" :src="grid" alt="" width="366" height="366" />
          <div class="text">
            <p class="title">
              <span>BU GÖZLER{{ ' ' }}</span
              ><span class="indent">DAHA NELER{{ ' ' }}</span
              ><span>GÖRECEK???</span>
            </p>
            <p class="sub">Daha önce görülmemiş her şey burada!</p>
          </div>
          <img
            class="pic"
            :src="eye"
            alt="Kocaman açılmış göz çizimi"
            width="647"
            height="340"
            loading="lazy"
          />
        </div>
      </div>
    </div>

    <button class="arrow left" type="button" aria-label="Önceki slayt" @click="move(-1)">
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 3L7 12l9 9" />
      </svg>
    </button>
    <button class="arrow right" type="button" aria-label="Sonraki slayt" @click="move(1)">
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 3l9 9-9 9" />
      </svg>
    </button>
    <WaveBand class="hero-wave" />
  </section>
</template>

<style scoped>
/* --h: slayt yüksekliği. Yazılar ve görseller hem genişliğe hem buna göre ölçeklenir. */
.hero {
  --wave: clamp(112px, 13.9vw, 270px);
  --arrow: clamp(44px, 5vw, 76px);
  --h: clamp(400px, min(62vw, 100svh), 1080px);
  position: relative;
}
.slides {
  display: flex;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.slides::-webkit-scrollbar {
  display: none;
}
.slides:focus-visible {
  outline-offset: -6px;
}
.slide {
  position: relative;
  flex: 0 0 100%;
  height: var(--h);
  overflow: hidden;
  scroll-snap-align: start;
  scroll-snap-stop: always;
}
.s1 {
  background: var(--sand);
}
.s2 {
  background: #d4e2d5;
}
.s3 {
  background: #d7dae5;
}
.s4 {
  background: #d5dae5;
}
.s5 {
  background: #e4d4d4;
}
.inner {
  position: relative;
  display: grid;
  grid-template: minmax(0, 1fr) / 1.15fr 1fr;
  gap: 4vw;
  align-items: center;
  max-width: 1680px;
  height: 100%;
  margin-inline: auto;
  padding: clamp(74px, calc(var(--h) * 0.15), 120px) clamp(20px, 9vw, 170px) var(--wave);
}
.single {
  grid-template-columns: 1fr;
  text-align: center;
}
.title,
.text {
  position: relative;
}
.title {
  font-family: var(--black);
  font-size: min(6.6vw, 112px, calc(var(--h) * 0.12));
  letter-spacing: -0.03em;
  line-height: 1.02;
}
.title span {
  display: block;
}
.big {
  font-size: min(13.5vw, 230px, calc(var(--h) * 0.24));
}
.second {
  font-size: min(5.4vw, 92px, calc(var(--h) * 0.1));
  line-height: 1.08;
}
.sub {
  margin-top: 0.8em;
  font-size: clamp(16px, 1.9vw, 28px);
}
.pic {
  width: auto;
  max-height: min(100%, 38vw, 640px);
  justify-self: center;
}
.s1 .g1 {
  top: 22%;
  left: 5%;
}
.s1 .g2 {
  top: 40%;
  left: 42%;
  width: 13%;
}
.s2 .g1 {
  top: 24%;
  left: 10%;
}
.s2 .g2 {
  top: 38%;
  right: 8%;
}
.s3 .g1 {
  top: 20%;
  left: 30%;
}
.s4 .g1 {
  top: 44%;
  left: 4%;
}
.s5 .g1 {
  top: 18%;
  right: 6%;
}
.arrow {
  position: absolute;
  top: 43%;
  z-index: 4;
  display: grid;
  place-items: center;
  width: var(--arrow);
  height: calc(var(--arrow) * 1.45);
  background: var(--ink);
  color: #fff;
}
.arrow:hover {
  background: var(--red);
}
.arrow svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 4;
}
.left {
  left: 0;
  border-radius: 0 99px 99px 0;
}
.right {
  right: 0;
  border-radius: 99px 0 0 99px;
}
.hero-wave {
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 3;
  pointer-events: none;
}

@media (max-width: 1100px) {
  .inner {
    gap: 3vw;
    padding-inline: max(7.6vw, calc(var(--arrow) + 10px));
  }
}
/* Telefon: yazı ve görsel yan yana kalır, oklar alta iner */
@media (max-width: 520px) {
  .hero {
    --arrow: 40px;
    --h: clamp(364px, 102vw, 520px);
  }
  .inner {
    grid-template-columns: 1.32fr 1fr;
    padding: clamp(76px, 21vw, 104px) 5.2vw calc(var(--wave) + 18px);
  }
  .single {
    grid-template-columns: 1fr;
  }
  .title {
    font-size: 7.3vw;
  }
  .big {
    font-size: 15vw;
  }
  .second {
    font-size: 8vw;
  }
  .sub {
    font-size: clamp(14px, 3.8vw, 18px);
    line-height: 1.35;
  }
  .pic {
    max-height: 100%;
  }
  .s1 .g2 {
    display: none;
  }
  .arrow {
    top: auto;
    bottom: calc(var(--wave) * 0.6);
  }
}
</style>
