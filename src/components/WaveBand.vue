<script setup>
import { computed, onBeforeUnmount, ref, useId, watch } from 'vue'
import { useInView } from '@/composables/useInView'
import { useReducedMotion } from '@/composables/useReducedMotion'

// color: dalganın altında kalan (bir sonraki bölümün) rengi
defineProps({ color: { type: String, default: '#fff' } })

const CURVE =
  'M-20 62 C 90 40 150 80 210 130 S 330 195 430 170 S 620 100 700 110 S 830 190 960 190 S 1180 130 1280 80 S 1420 50 1460 60'
const REPEAT = 7
const SPEED = 0.025 // birim / ms
const text = 'CREATIVE ADVERTISING AGENCY\u00a0\u00a0·\u00a0\u00a0'.repeat(REPEAT)

const id = `wave-${useId()}`
const root = ref(null)
const textPath = ref(null)
const inView = useInView(root)
const reduced = useReducedMotion()
const running = computed(() => inView.value && !reduced.value)

let frame = 0
let last = 0
let offset = 0
let period = 0

function tick(now) {
  if (period) {
    offset = (offset - Math.min(50, now - last) * SPEED) % period
    textPath.value.setAttribute('startOffset', offset)
  }
  last = now
  frame = requestAnimationFrame(tick)
}

watch(running, async (on) => {
  cancelAnimationFrame(frame)
  if (!on) return
  // Yazı tipi inmeden ölçülürse kayma sırasında atlama olur
  await document.fonts.ready
  if (!running.value) return
  cancelAnimationFrame(frame)
  period = textPath.value.getComputedTextLength() / REPEAT
  last = performance.now()
  frame = requestAnimationFrame(tick)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <svg
    ref="root"
    class="wave"
    viewBox="0 0 1440 200"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
  >
    <path :d="`${CURVE} L1460 210 L-20 210Z`" :fill="color" />
    <path :id="id" :d="CURVE" fill="none" />
    <text dy="-12">
      <textPath ref="textPath" :href="`#${id}`" startOffset="0">{{ text }}</textPath>
    </text>
  </svg>
</template>

<style scoped>
.wave {
  display: block;
  width: 100%;
  height: clamp(112px, 13.9vw, 270px);
  margin-bottom: -1px;
}
text {
  font-family: var(--black);
  font-size: 23px;
  letter-spacing: 0.2px;
}
</style>
