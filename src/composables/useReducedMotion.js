import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Ziyaretçinin "hareketi azalt" ayarını izler. */
export function useReducedMotion() {
  const reduced = ref(false)
  let query
  const update = () => (reduced.value = query.matches)

  onMounted(() => {
    query = window.matchMedia('(prefers-reduced-motion: reduce)')
    update()
    query.addEventListener('change', update)
  })
  onBeforeUnmount(() => query?.removeEventListener('change', update))
  return reduced
}
