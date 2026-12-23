<script setup>
import { computed, onMounted, ref } from 'vue'
import { useInView } from '@/composables/useInView'
import { useReducedMotion } from '@/composables/useReducedMotion'
import { useTicker } from '@/composables/useTicker'
import bubble from '@/assets/konusma-balonu.webp'

const files = import.meta.glob('@/assets/telefon/*.webp', {
  eager: true,
  query: '?url',
  import: 'default'
})
const PHONES = [
  { name: 'Arm & Hammer Türkiye', file: 'arm-hammer-turkiye-instagram' },
  { name: 'Morando', file: 'morando-instagram' },
  { name: 'Optimum Nutrition', file: 'optimum-nutrition-instagram' },
  { name: 'Ritter Sport', file: 'ritter-sport-instagram' },
  { name: 'Batiste', file: 'batiste-instagram' },
  { name: 'Loacker', file: 'loacker-instagram' },
  { name: 'Lindt', file: 'lindt-instagram' },
  { name: 'Kikkoman', file: 'kikkoman-instagram' },
  { name: 'Tabasco', file: 'tabasco-instagram' }
].map((phone) => ({ ...phone, src: files[`/src/assets/telefon/${phone.file}.webp`] }))

const root = ref(null)
const nearby = useInView(root, '300px')
const reduced = useReducedMotion()
const current = ref(0)
const previous = ref(-1)
const ready = ref(new Set())
const started = ref(false)

// Her görsel ~85 KB: yalnızca görünen ve sıradaki indirilir, inenler sayfada kalır.
const shown = computed(() =>
  PHONES.map((phone, i) => ({ ...phone, i })).filter(
    ({ i }) =>
      i === current.value ||
      i === previous.value ||
      ready.value.has(i) ||
      (started.value && i === next())
  )
)
const active = computed(() => nearby.value && !reduced.value)

function next() {
  return (current.value + 1) % PHONES.length
}
function onLoad(i) {
  ready.value = new Set(ready.value).add(i)
}
function stateOf(i) {
  return { on: i === current.value, old: i === previous.value }
}

// İlk görsel, sayfa kodu çalışmadan önce inmiş olabilir
onMounted(() => root.value.querySelector('.phone').complete && onLoad(0))

useTicker(active, 3500, () => {
  started.value = true
  if (!ready.value.has(next())) return
  previous.value = current.value
  current.value = next()
})
</script>

<template>
  <div ref="root" class="phones">
    <img
      v-for="phone in shown"
      :key="phone.i"
      class="phone"
      :class="stateOf(phone.i)"
      :src="phone.src"
      :alt="`Telefon ekranında ${phone.name} Instagram hesabı`"
      :aria-hidden="phone.i !== current"
      width="1612"
      height="892"
      decoding="async"
      @load="onLoad(phone.i)"
    />
    <img class="bubble" :src="bubble" alt="" width="229" height="130" />
  </div>
</template>

<style scoped>
.phones {
  position: relative;
  width: 100%;
  aspect-ratio: 1612 / 892;
}
.phone {
  position: absolute;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  opacity: 0;
}
.old {
  z-index: 1;
  opacity: 1;
}
.on {
  z-index: 2;
  opacity: 1;
  animation: fade-in 0.7s ease-out;
}
@keyframes fade-in {
  from {
    opacity: 0;
  }
}
.bubble {
  position: absolute;
  top: 4.5%;
  right: 5%;
  z-index: 3;
  width: 12%;
}
@media (max-width: 700px) {
  .phones {
    width: 215%;
    margin-left: -106%;
  }
  .bubble {
    top: 5%;
    right: auto;
    left: 82.2%;
    width: 10.6%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .on {
    animation: none;
  }
}
</style>
