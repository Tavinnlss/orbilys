<script setup>
import { PARTNERS } from '../../data/content'
import SectionHeader from '../ui/SectionHeader.vue'

const partners = [...PARTNERS, ...PARTNERS]
</script>

<template>
  <section class="partners section" id="parceiros">
    <div class="container">
      <SectionHeader
        label="Parceiros"
        title="Empresas que confiam em nós"
        subtitle="Já ajudamos centenas de empresas a transformar seus processos digitais."
      />
    </div>

    <div class="partners__slider" data-reveal>
      <div class="partners__fade partners__fade--left" aria-hidden="true" />
      <div class="partners__fade partners__fade--right" aria-hidden="true" />

      <div class="partners__track">
        <div class="partners__inner">
          <div
            v-for="(partner, i) in partners"
            :key="`${partner}-${i}`"
            class="partners__logo glass"
          >
            <span class="partners__logo-text">{{ partner }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.partners {
  position: relative;
  overflow: hidden;
}

.partners__slider {
  position: relative;
  margin-top: 20px;
}

.partners__track {
  overflow: hidden;
}

.partners__inner {
  display: flex;
  gap: 32px;
  animation: marquee 30s linear infinite;
  width: max-content;
}

.partners__logo {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 80px;
  border-radius: var(--radius-md);
  transition: transform var(--transition-base), border-color var(--transition-base), box-shadow var(--transition-base);
}

.partners__logo:hover {
  transform: scale(1.05);
  border-color: rgba(92, 16, 156, 0.3);
  box-shadow: var(--shadow-glow);
}

.partners__logo-text {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  transition: color var(--transition-fast);
}

.partners__logo:hover .partners__logo-text {
  color: var(--color-primary);
}

.partners__fade {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 100px;
  z-index: 2;
  pointer-events: none;
}

.partners__fade--left {
  left: 0;
  background: linear-gradient(to right, var(--bg-primary), transparent);
}

.partners__fade--right {
  right: 0;
  background: linear-gradient(to left, var(--bg-primary), transparent);
}
</style>
