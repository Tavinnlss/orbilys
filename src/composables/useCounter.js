import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useCounter(elementRef, target, suffix = '', duration = 2) {
  const current = ref(0)
  let tween

  onMounted(() => {
    if (!elementRef.value) return

    tween = gsap.to(current, {
      value: target,
      duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: elementRef.value,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        if (elementRef.value) {
          elementRef.value.textContent = Math.round(current.value) + suffix
        }
      },
    })
  })

  onUnmounted(() => {
    tween?.kill()
  })

  return { current }
}
