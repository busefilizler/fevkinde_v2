import { onBeforeUnmount, watch } from 'vue'

/** active true iken callback'i her ms'de bir çağırır, bileşen kalkınca durur. */
export function useTicker(active, ms, callback) {
  let id
  watch(
    active,
    (on) => {
      clearInterval(id)
      if (on) id = setInterval(callback, ms)
    },
    { immediate: true }
  )
  onBeforeUnmount(() => clearInterval(id))
}
