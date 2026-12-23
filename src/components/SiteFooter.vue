<script setup>
import { computed, ref } from 'vue'
import { useInView } from '@/composables/useInView'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { useTicker } from '@/composables/useTicker'
import { EMAIL, FOOTER_WORDS, SOCIAL } from '@/data/site'
import logo from '@/assets/fevkinde-ajans-logo-beyaz.webp'

const root = ref(null)
const index = ref(0)
const inView = useInView(root)
const reduced = useReducedMotion()

useTicker(
  computed(() => inView.value && !reduced.value),
  3000,
  () => (index.value = (index.value + 1) % FOOTER_WORDS.length)
)
</script>

<template>
  <footer id="iletisim" ref="root" class="footer">
    <div class="wrap">
      <div class="row">
        <h2 aria-label="Creative every day">
          <span>{{ FOOTER_WORDS[index] }}{{ ' ' }}</span
          ><span>EVERY DAY</span>
        </h2>
        <a class="cta heavy" :href="`mailto:${EMAIL}`">BİZE ULAŞIN</a>
      </div>
      <img
        class="logo"
        :src="logo"
        alt="Fevkinde Ajans logosu"
        width="3485"
        height="525"
        loading="lazy"
      />
      <div class="links">
        <span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
            <path
              fill-rule="evenodd"
              d="M12 1a8 8 0 0 0-8 8c0 6 8 14 8 14s8-8 8-14a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"
            />
          </svg>
          İstanbul &amp; Balıkesir
        </span>
        <a :href="`mailto:${EMAIL}`">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            stroke-width="2.4"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="M3 6.5l9 7 9-7" />
          </svg>
          {{ EMAIL }}
        </a>
        <a :href="SOCIAL.youtube" target="_blank" rel="noopener noreferrer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
            <path
              fill-rule="evenodd"
              d="M4 4h16a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm6 4v8l6-4z"
            />
          </svg>
          YouTube
        </a>
        <a :href="SOCIAL.instagram" target="_blank" rel="noopener noreferrer">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            stroke-width="2.4"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="6" />
            <circle cx="12" cy="12" r="4.6" />
            <circle cx="17.6" cy="6.4" r=".8" />
          </svg>
          Instagram
        </a>
        <a :href="SOCIAL.linkedin" target="_blank" rel="noopener noreferrer">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
            <path
              d="M2 8h4.4v14H2zM4.2 1.6a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM9 8h4.2v2c.7-1.3 2.2-2.4 4.3-2.4 4 0 5 2.6 5 6.4v8h-4.4v-7.2c0-1.8-.3-3.4-2.2-3.4-2 0-2.5 1.5-2.5 3.3V22H9z"
            />
          </svg>
          LinkedIn
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-block: clamp(48px, 5vw, 88px) 36px;
  background: var(--ink);
  color: #fff;
}
.row {
  display: flex;
  gap: clamp(12px, 3vw, 40px);
  align-items: center;
  justify-content: space-between;
}
h2 {
  white-space: nowrap;
}
.cta {
  white-space: nowrap;
  padding: 0.6em 0.9em;
  background: var(--sand);
  color: var(--ink);
  font-size: clamp(24px, 3vw, 46px);
  line-height: 1.1;
  transform: skewY(-6deg);
}
.cta:hover {
  background: var(--yellow);
}
.logo {
  width: clamp(150px, 16vw, 250px);
  margin: clamp(56px, 6vw, 96px) auto 28px;
}
.links {
  display: grid;
  grid-template-columns: repeat(5, auto);
  justify-content: space-between;
  padding-top: 20px;
  border-top: 1px solid #6b6b6b;
  font-size: clamp(16px, 1.3vw, 20px);
}
.links > * {
  display: flex;
  gap: 10px;
  align-items: center;
  min-height: 44px;
}
.links svg {
  flex: none;
}
.links a:hover {
  text-decoration: underline;
}
@media (max-width: 1000px) {
  h2 {
    font-size: clamp(20px, 7.3vw, 72px);
  }
  .cta {
    font-size: clamp(15px, 4.5vw, 38px);
  }
}
/* Mobil: iletişim solda, sosyal medya sağda alt alta */
@media (max-width: 760px) {
  .links {
    grid-template-columns: auto auto;
    font-size: clamp(15px, 4vw, 17px);
  }
  .links > * {
    gap: 8px;
  }
  .links > :nth-child(n + 3) {
    grid-column: 2;
  }
  .links > :nth-child(3) {
    grid-row: 1;
  }
  .links > :nth-child(4) {
    grid-row: 2;
  }
}
</style>
