<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { EMAIL, NAV } from '@/data/site'
import logo from '@/assets/fevkinde-ajans-logo.webp'
import logoWhite from '@/assets/fevkinde-ajans-logo-beyaz.webp'

const dialog = ref(null)
const isOpen = ref(false)
let desktop

function setOpen(open) {
  isOpen.value = open
  document.documentElement.classList.toggle('menu-open', open)
}
function openMenu() {
  dialog.value.showModal()
  setOpen(true)
}
function closeMenu() {
  setOpen(false)
  dialog.value?.close()
}
// Menü açıkken ekran genişlerse (telefon yan çevrilirse) kapat
const onResize = () => desktop.matches && closeMenu()

onMounted(() => {
  desktop = window.matchMedia('(min-width: 701px)')
  desktop.addEventListener('change', onResize)
})
onBeforeUnmount(() => {
  desktop?.removeEventListener('change', onResize)
  setOpen(false)
})
</script>

<template>
  <header class="top">
    <div class="wrap bar">
      <a class="home" href="#ust" aria-label="Fevkinde Ajans, sayfa başı">
        <img class="logo" :src="logo" alt="Fevkinde Ajans logosu" width="1673" height="252" />
      </a>
      <nav class="nav heavy" aria-label="Ana menü">
        <a v-for="item in NAV" :key="item.id" :href="`#${item.id}`" :style="{ '--c': item.color }">
          {{ item.label }}
        </a>
      </nav>
      <button
        class="burger"
        type="button"
        aria-label="Menüyü aç"
        aria-haspopup="dialog"
        :aria-expanded="isOpen"
        @click="openMenu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 7h18M3 13h18M3 19h11" />
        </svg>
      </button>
    </div>
  </header>

  <dialog ref="dialog" class="menu heavy" aria-label="Menü" @close="setOpen(false)">
    <div class="menu-inner">
      <div class="menu-head">
        <img :src="logoWhite" alt="Fevkinde Ajans logosu" width="3485" height="525" />
        <button type="button" aria-label="Menüyü kapat" @click="closeMenu">
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 4l16 16M20 4L4 20" />
          </svg>
        </button>
      </div>
      <a
        v-for="item in NAV"
        :key="item.id"
        class="menu-link"
        :href="`#${item.id}`"
        :style="{ '--c': item.menuColor }"
        @click="closeMenu"
      >
        {{ item.label }}
      </a>
      <a class="menu-mail" :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
    </div>
  </dialog>
</template>

<style scoped>
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 5;
}
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: clamp(18px, 3.4vw, 52px);
}
.home {
  padding-block: 14px;
}
.logo {
  width: clamp(132px, 18vw, 290px);
}
.nav {
  display: flex;
  gap: clamp(18px, 2.8vw, 46px);
  font-size: clamp(14px, 1.35vw, 20px);
}
.nav a {
  padding: 12px 0;
  border-bottom: 4px solid transparent;
}
.nav a:hover {
  border-color: var(--c);
}
.burger {
  display: none;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--ink);
}
svg {
  fill: none;
  stroke: #fff;
  stroke-width: 3;
}
.menu {
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  background: var(--ink);
  color: #fff;
}
.menu-inner {
  display: flex;
  flex-direction: column;
  min-height: 100%;
}
.menu-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
}
.menu-head img {
  width: 140px;
}
.menu-head button {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
}
.menu-link {
  display: flex;
  flex: 1 0 60px;
  align-items: center;
  padding-inline: 20px;
  background: var(--c);
  color: var(--ink);
  font-size: 36px;
  line-height: 1.1;
}
.menu-link:focus-visible {
  outline-color: var(--ink);
  outline-offset: -8px;
}
.menu-mail {
  padding: 26px 20px;
  font-size: 20px;
}
@media (max-width: 700px) {
  .nav {
    display: none;
  }
  .burger {
    display: grid;
  }
}
</style>
