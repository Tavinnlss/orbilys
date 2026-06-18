<script setup>
import { RESOURCES } from '../../data/content'
import SectionHeader from '../ui/SectionHeader.vue'

const icons = {
  code: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
  globe: 'M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M2 12h20 M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z',
  layers: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  users: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
  chart: 'M18 20V10M12 20V4M6 20v-6',
  api: 'M4 7V4h16v3M9 20h6M12 4v16',
  link: 'M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71',
  mobile: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
  brain: 'M12 2a7 7 0 017 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 01-2 2h-4a2 2 0 01-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 017-7z',
  zap: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  database: 'M12 2C8.134 2 5 3.343 5 5v14c0 1.657 3.134 3 7 3s7-1.343 7-3V5c0-1.657-3.134-3-7-3zM5 9c0 1.657 3.134 3 7 3s7-1.343 7-3M5 14c0 1.657 3.134 3 7 3s7-1.343 7-3',
  cloud: 'M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z',
}
</script>

<template>
  <section class="resources section" id="recursos">
    <div class="tech-grid" aria-hidden="true" />
    <div class="container">
      <SectionHeader
        label="Recursos"
        title="Nossos Recursos"
        subtitle="Soluções completas para todas as necessidades do seu negócio digital."
        gradient
      />

      <div class="resources__grid">
        <div
          v-for="(resource, index) in RESOURCES"
          :key="resource.title"
          class="resources__card glass"
          data-reveal
          :data-reveal-delay="(index % 4) * 0.08"
        >
          <div class="resources__icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path :d="icons[resource.icon]" />
            </svg>
          </div>
          <h3 class="resources__title">{{ resource.title }}</h3>
          <div class="resources__glow" aria-hidden="true" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.resources {
  position: relative;
}

.resources__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.resources__card {
  position: relative;
  padding: 32px 24px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: transform var(--transition-base), box-shadow var(--transition-base), border-color var(--transition-base);
  cursor: default;
}

.resources__card:hover {
  transform: translateY(-6px) scale(1.02);
  border-color: rgba(92, 16, 156, 0.3);
  box-shadow: var(--shadow-glow);
}

.resources__card:hover .resources__glow {
  opacity: 1;
}

.resources__icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(92, 16, 156, 0.1);
  border-radius: var(--radius-md);
  color: var(--color-primary);
  margin-bottom: 20px;
  transition: background var(--transition-fast), transform var(--transition-fast);
}

.resources__card:hover .resources__icon {
  background: rgba(92, 16, 156, 0.2);
  transform: scale(1.1);
}

.resources__icon svg {
  width: 24px;
  height: 24px;
}

.resources__title {
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
}

.resources__glow {
  position: absolute;
  bottom: -50%;
  left: 50%;
  transform: translateX(-50%);
  width: 200px;
  height: 100px;
  background: radial-gradient(ellipse, rgba(92, 16, 156, 0.2), transparent 70%);
  opacity: 0;
  transition: opacity var(--transition-base);
  pointer-events: none;
}

@media (max-width: 1024px) {
  .resources__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .resources__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .resources__grid {
    grid-template-columns: 1fr;
  }
}
</style>
