<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { STATS } from '../../data/content'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)
let ctx

onMounted(() => {
  if (!sectionRef.value) return

  ctx = gsap.context(() => {
    STATS.forEach((stat, index) => {
      const el = sectionRef.value.querySelector(`[data-stat="${index}"]`)
      if (!el) return

      const counter = { val: 0 }
      gsap.to(counter, {
        val: stat.value,
        duration: 2.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          el.textContent = Math.round(counter.val) + stat.suffix
        },
      })
    })
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section ref="sectionRef" class="stats section">
    <div class="stats__glow" aria-hidden="true" />
    <div class="container">
      <div class="stats__grid">
        <div
          v-for="(stat, index) in STATS"
          :key="stat.label"
          class="stats__item glass"
          data-reveal
          :data-reveal-delay="index * 0.1"
        >
          <span class="stats__value gradient-text" :data-stat="index">0{{ stat.suffix }}</span>
          <span class="stats__label">{{ stat.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stats {
  position: relative;
  background: var(--bg-secondary);
  padding: clamp(60px, 8vw, 100px) 0;
}

.stats__glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 300px;
  background: radial-gradient(ellipse, rgba(92, 16, 156, 0.12), transparent 70%);
  pointer-events: none;
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.stats__item {
  text-align: center;
  padding: 48px 24px;
  border-radius: var(--radius-lg);
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}

.stats__item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-glow);
}

.stats__value {
  display: block;
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1;
  margin-bottom: 8px;
}

.stats__label {
  font-size: 0.9375rem;
  color: var(--text-secondary);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

@media (max-width: 768px) {
  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .stats__grid {
    grid-template-columns: 1fr;
  }
}
</style>
