<script setup>
import { computed, ref } from 'vue'
import TitleMark from './TitleMark.vue'
import { EVENT_SERVICES, SOCIAL, VIDEOS } from '@/data/site'
import poster from '@/assets/hepsipay-lansman-etkinligi.webp'

const current = ref(0)
const playing = ref(false)

// YouTube'a ancak ziyaretçi oynat deyince bağlanılır; site hızlı açılır, çerez bırakılmaz.
const embedUrl = computed(
  () =>
    `https://www.youtube-nocookie.com/embed/${VIDEOS[current.value].id}?autoplay=1&rel=0&playsinline=1`
)

function play(index) {
  current.value = index
  playing.value = true
}
</script>

<template>
  <section id="event" class="event">
    <div class="wrap">
      <h2>
        <span class="indent">EVENT{{ ' ' }}</span
        ><span>MANAGEMENT</span><TitleMark />
      </h2>
      <ul class="tags services">
        <li v-for="service in EVENT_SERVICES" :key="service">{{ service }}</li>
      </ul>

      <div class="player">
        <div class="screen">
          <iframe
            v-if="playing"
            :key="embedUrl"
            :src="embedUrl"
            :title="VIDEOS[current].title"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
          <button
            v-else
            class="poster"
            type="button"
            :aria-label="`Videoyu oynat: ${VIDEOS[current].title}`"
            @click="play(current)"
          >
            <img
              :src="poster"
              alt="Hepsipay One Click Magic lansman etkinliğinde sahne ve ışık kurulumu"
              width="1280"
              height="670"
              loading="lazy"
              decoding="async"
            />
            <span class="play">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2l17 10L5 22z" /></svg>
            </span>
          </button>
        </div>
        <div class="list">
          <button
            v-for="(video, i) in VIDEOS"
            :key="video.id"
            type="button"
            :class="{ on: i === current }"
            :aria-current="i === current || undefined"
            @click="play(i)"
          >
            {{ video.title }}
          </button>
          <a class="heavy" :href="SOCIAL.youtube" target="_blank" rel="noopener noreferrer">
            Tüm videolar YouTube'da
          </a>
        </div>
      </div>
      <p class="closing">Sizlerin başarı hikayelerine katkıda bulunmak en temel misyonumuzdur.</p>
    </div>
  </section>
</template>

<style scoped>
.event {
  position: relative;
  overflow: hidden;
  padding-block: clamp(40px, 4.5vw, 84px) clamp(64px, 7vw, 120px);
}
.services {
  max-width: 66em;
  margin-top: clamp(48px, 5vw, 84px);
}
/* Üzerine gelince sırayla Fevkinde renkleri */
.services li {
  transition:
    background-color 0.2s,
    color 0.2s;
}
@media (hover: hover) {
  .services li:hover {
    background: var(--tag);
    color: var(--tag-text, var(--ink));
  }
}
.services li:nth-child(6n + 1) {
  --tag: #fdd10f;
}
.services li:nth-child(6n + 2) {
  --tag: #eb4224;
  --tag-text: #fff;
}
.services li:nth-child(6n + 3) {
  --tag: #f37525;
}
.services li:nth-child(6n + 4) {
  --tag: #2da4a4;
}
.services li:nth-child(6n + 5) {
  --tag: #2380c5;
  --tag-text: #fff;
}
.services li:nth-child(6n + 6) {
  --tag: #a8c239;
}
.player {
  display: grid;
  grid-template-columns: 2.3fr 1fr;
  margin-top: clamp(40px, 5vw, 80px);
  background: var(--ink);
  color: #fff;
}
.screen {
  position: relative;
  aspect-ratio: 16 / 9;
}
.screen iframe,
.poster,
.poster img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.poster img {
  object-fit: cover;
}
.poster:focus-visible {
  outline-color: #fff;
  outline-offset: -8px;
}
.play {
  position: absolute;
  bottom: clamp(16px, 4%, 40px);
  left: clamp(16px, 3%, 40px);
  display: grid;
  place-items: center;
  width: clamp(60px, 6vw, 96px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #fff;
  color: var(--ink);
}
.play svg {
  width: 36%;
  fill: currentColor;
}
.poster:hover .play {
  background: var(--red);
  color: #fff;
}
.list {
  display: flex;
  flex-direction: column;
}
.list > * {
  display: flex;
  flex: 1;
  align-items: center;
  min-height: 56px;
  padding: 10px 24px;
  border-bottom: 1px solid rgb(255 255 255 / 0.2);
  font-size: clamp(16px, 1.25vw, 19px);
  line-height: 1.25;
  text-align: left;
}
.list > a {
  border: 0;
  font-size: clamp(17px, 1.35vw, 20px);
}
.list > :focus-visible {
  outline-offset: -5px;
}
.list > button:hover {
  background: #2b2b2b;
}
.list > a:hover {
  background: var(--red);
}
.list > button.on {
  background: var(--yellow);
  color: var(--ink);
}
.closing {
  margin-top: clamp(28px, 3vw, 48px);
  font-size: clamp(20px, 2.3vw, 36px);
  line-height: 1.35;
}
@media (max-width: 1000px) {
  .player {
    grid-template-columns: 1fr;
  }
  .list {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 700px) {
  .player {
    margin-inline: calc(-1 * var(--gutter));
  }
  .list {
    grid-template-columns: 1fr;
  }
}
</style>
