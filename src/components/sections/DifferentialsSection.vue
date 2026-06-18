<script setup>
import { DIFFERENTIALS } from '../../data/content'
import SectionHeader from '../ui/SectionHeader.vue'
import MouseGlow from '../ui/MouseGlow.vue'

const iconMap = {
  rocket: '🚀',
  shield: '🔒',
  gear: '⚙️',
  cloud: '☁️',
  trending: '📈',
  handshake: '🤝',
  lightbulb: '💡',
  cpu: '🧠',
}
</script>

<template>
  <section class="differentials section" id="diferenciais">
    <div class="differentials__bg" aria-hidden="true" />
    <MouseGlow class="container">
      <SectionHeader
        label="Diferenciais"
        title="Por que escolher a Nexus?"
        subtitle="Combinamos expertise técnica, design excepcional e foco total em resultados."
      />

      <div class="differentials__grid">
        <div
          v-for="(item, index) in DIFFERENTIALS"
          :key="item.title"
          class="differentials__card glass"
          data-reveal
          :data-reveal-delay="(index % 4) * 0.1"
        >
          <div class="differentials__icon-wrap">
            <span class="differentials__icon">{{ iconMap[item.icon] }}</span>
            <div class="differentials__icon-glow" aria-hidden="true" />
          </div>
          <h3 class="differentials__title">{{ item.title }}</h3>
          <p class="differentials__desc">{{ item.description }}</p>
          <div class="differentials__card-glow" aria-hidden="true" />
        </div>
      </div>
    </MouseGlow>
  </section>
</template>

<style scoped>
.differentials {
  position: relative;
  background: var(--bg-secondary);
  overflow: hidden;
}

.differentials__bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(92, 16, 156, 0.08), transparent 60%);
  pointer-events: none;
}

.differentials__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.differentials__card {
  position: relative;
  padding: 36px 28px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow var(--transition-base);
}

.differentials__card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(92, 16, 156, 0.2);
}

.differentials__card:hover .differentials__icon-glow {
  opacity: 1;
  transform: scale(1.5);
}

.differentials__card:hover .differentials__card-glow {
  opacity: 1;
}

.differentials__icon-wrap {
  position: relative;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}

.differentials__icon {
  font-size: 1.75rem;
  position: relative;
  z-index: 1;
}

.differentials__icon-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, rgba(92, 16, 156, 0.4), transparent 70%);
  border-radius: 50%;
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.differentials__title {
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: 10px;
}

.differentials__desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.differentials__card-glow {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--gradient-primary);
  opacity: 0;
  transition: opacity var(--transition-base);
}

@media (max-width: 1024px) {
  .differentials__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .differentials__grid {
    grid-template-columns: 1fr;
  }
}
</style>
