import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Öğe ekrandayken true olur; animasyonlar ekran dışında pil harcamasın diye. */
export function useInView(target, rootMargin = '0px') {
  const inView = ref(false)
  let observer

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => (inView.value = entries[entries.length - 1].isIntersecting),
      { rootMargin }
    )
    observer.observe(target.value)
  })
  onBeforeUnmount(() => observer?.disconnect())
  return inView
}
