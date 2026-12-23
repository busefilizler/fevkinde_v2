<script setup>
// Başlığın yanındaki !!! / ??? ve arkasına sabitlenmiş noktalı daire
defineProps({ text: { type: String, default: '!!!' } })
</script>

<template>
  <b class="mark" aria-hidden="true"><i class="dots"></i>{{ text }}</b>
</template>

<style scoped>
.mark {
  position: absolute;
  top: 0.55em;
  right: -1.2em;
  z-index: -1;
  font-size: 0.95em;
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 1;
  white-space: nowrap;
  transform: rotate(22deg);
}
.dots {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: -1;
  width: 1.9em;
  height: 1.9em;
  margin: -0.95em 0 0 -0.95em;
  border-radius: 50%;
  background: radial-gradient(var(--ink) 1.4px, transparent 1.7px) 50% 50% / 11px 11px;
  opacity: 0.75;
}
</style>
