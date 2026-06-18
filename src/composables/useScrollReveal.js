import { onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal(containerRef, options = {}) {
  let ctx

  onMounted(() => {
    if (!containerRef.value) return

    ctx = gsap.context(() => {
      const defaults = {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        ...options,
      }

      gsap.utils.toArray(containerRef.value.querySelectorAll('[data-reveal]')).forEach((el) => {
        const delay = parseFloat(el.dataset.revealDelay) || 0
        const y = parseFloat(el.dataset.revealY) || defaults.y
        const scale = parseFloat(el.dataset.revealScale) || 1
        const rotate = parseFloat(el.dataset.revealRotate) || 0
        const blur = parseFloat(el.dataset.revealBlur) || 0

        gsap.fromTo(
          el,
          {
            y,
            opacity: 0,
            scale: scale !== 1 ? scale : 1,
            rotation: rotate,
            filter: blur ? `blur(${blur}px)` : 'blur(0px)',
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotation: 0,
            filter: 'blur(0px)',
            duration: defaults.duration,
            delay,
            ease: defaults.ease,
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, containerRef.value)
  })

  onUnmounted(() => {
    ctx?.revert()
  })
}

export function useParallax(containerRef) {
  let ctx

  onMounted(() => {
    if (!containerRef.value) return

    ctx = gsap.context(() => {
      containerRef.value.querySelectorAll('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.3
        gsap.fromTo(
          el,
          { y: -speed * 60 },
          {
            y: speed * 60,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') || el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })
    }, containerRef.value)
  })

  onUnmounted(() => {
    ctx?.revert()
  })
}
