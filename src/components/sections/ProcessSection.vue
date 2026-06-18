<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { PROCESS_STEPS } from '../../data/content'
import SectionHeader from '../ui/SectionHeader.vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref(null)
let ctx

onMounted(() => {
  if (!sectionRef.value) return

  ctx = gsap.context(() => {
    const items = sectionRef.value.querySelectorAll('.process__item')
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { x: index % 2 === 0 ? -60 : 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    })

    const line = sectionRef.value.querySelector('.process__line-fill')
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.value,
            start: 'top 60%',
            end: 'bottom 40%',
            scrub: true,
          },
        }
      )
    }
  }, sectionRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <section ref="sectionRef" class="process section">
    <div class="tech-grid" aria-hidden="true" />
    <div class="container">
      <SectionHeader
        label="Processo"
        title="Como trabalhamos"
        subtitle="Um processo estruturado e transparente do início ao suporte contínuo."
      />

      <div class="process__timeline">
        <div class="process__line" aria-hidden="true">
          <div class="process__line-fill" />
        </div>

        <div
          v-for="step in PROCESS_STEPS"
          :key="step.step"
          class="process__item"
        >
          <div class="process__marker">
            <span class="process__step">{{ step.step }}</span>
          </div>
          <div class="process__content glass">
            <h3 class="process__title">{{ step.title }}</h3>
            <p class="process__desc">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process {
  position: relative;
}

.process__timeline {
  position: relative;
  max-width: 700px;
  margin: 0 auto;
}

.process__line {
  position: absolute;
  left: 28px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--border-color);
}

.process__line-fill {
  width: 100%;
  height: 100%;
  background: var(--gradient-primary);
  transform-origin: top;
  border-radius: 2px;
}

.process__item {
  display: flex;
  gap: 32px;
  margin-bottom: 40px;
  position: relative;
}

.process__item:last-child {
  margin-bottom: 0;
}

.process__marker {
  flex-shrink: 0;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-primary);
  border-radius: 50%;
  box-shadow: var(--shadow-glow);
  position: relative;
  z-index: 1;
}

.process__step {
  font-size: 0.875rem;
  font-weight: 800;
  color: white;
}

.process__content {
  flex: 1;
  padding: 28px 32px;
  border-radius: var(--radius-lg);
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}

.process__content:hover {
  transform: translateX(8px);
  box-shadow: var(--shadow-glow);
}

.process__title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.process__desc {
  font-size: 0.9375rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

@media (max-width: 768px) {
  .process__line {
    left: 20px;
  }

  .process__marker {
    width: 40px;
    height: 40px;
  }

  .process__step {
    font-size: 0.75rem;
  }

  .process__item {
    gap: 20px;
  }

  .process__content {
    padding: 20px;
  }
}
</style>
