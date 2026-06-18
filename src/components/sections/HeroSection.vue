<script setup>
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import AppButton from '../ui/AppButton.vue'
import MouseGlow from '../ui/MouseGlow.vue'
import { useTypewriter } from '../../composables/useTypewriter'
import heroImage from '../../img/heroImage.jpg'

const sectionRef = ref(null)
const subtitle = 'Soluções digitais sob medida para empresas que desejam inovar e crescer.'
const { displayText, isComplete } = useTypewriter(subtitle, 35)

onMounted(() => {
  const tl = gsap.timeline({ delay: 0.3 })

  tl.from('.hero__badge', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' })
    .from('.hero__title-line', { y: 80, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }, '-=0.4')
    .from('.hero__subtitle', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .from('.hero__actions', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
    .from('.hero__visual', { scale: 0.9, opacity: 0, duration: 1.2, ease: 'power3.out' }, '-=0.8')
    .from('.hero__float', { y: 40, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }, '-=0.6')
})
</script>

<template>
  <section ref="sectionRef" class="hero section" id="home">
    <div class="hero__bg">
      <div class="hero__gradient" aria-hidden="true" />
      <div class="hero__orb hero__orb--1" aria-hidden="true" />
      <div class="hero__orb hero__orb--2" aria-hidden="true" />
      <div class="tech-grid" aria-hidden="true" />
    </div>

    <MouseGlow class="hero__content container">
      <div class="hero__grid">
        <div class="hero__text">
          <div class="hero__badge">
            <span class="hero__badge-dot" />
            Tecnologia de ponta
          </div>

          <h1 class="hero__title">
            <span class="hero__title-line text-shimmer">
              Transformamos ideias
            </span>
            <span class="hero__title-line hero__title-line--gradient gradient-text">
              em sistemas inteligentes.
            </span>
          </h1>

          <p class="hero__subtitle">
            {{ displayText }}<span v-if="!isComplete" class="hero__cursor">|</span>
          </p>

          <div class="hero__actions">
            <AppButton variant="primary" size="lg" href="#contato">
              Solicitar Projeto
            </AppButton>
            <AppButton variant="secondary" size="lg" href="#solucoes">
              Conheça nossas soluções
            </AppButton>
          </div>
        </div>

        <div class="hero__visual">
          <div class="hero__image-wrapper" data-parallax="0.2">
            <img
              :src="heroImage"
              alt="Tecnologia e inovação digital"
              class="hero__image"
              loading="eager"
            />
            <div class="hero__image-overlay" />
          </div>

          <div class="hero__float hero__float--1 glass">
            <span class="hero__float-icon">⚡</span>
            <span>Performance</span>
          </div>
          <div class="hero__float hero__float--2 glass">
            <span class="hero__float-icon">🔒</span>
            <span>Segurança</span>
          </div>
          <div class="hero__float hero__float--3 glass">
            <span class="hero__float-icon">🚀</span>
            <span>Inovação</span>
          </div>
        </div>
      </div>
    </MouseGlow>

    <div class="hero__scroll" aria-hidden="true">
      <div class="hero__scroll-line" />
      <span>Scroll</span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: var(--header-height);
  position: relative;
}

.hero__bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.hero__gradient {
  position: absolute;
  inset: 0;
  background: var(--gradient-hero);
}

.hero__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  animation: pulse-glow 6s ease-in-out infinite;
}

.hero__orb--1 {
  width: 500px;
  height: 500px;
  background: rgba(92, 16, 156, 0.2);
  top: -10%;
  right: -5%;
}

.hero__orb--2 {
  width: 400px;
  height: 400px;
  background: rgba(155, 77, 255, 0.15);
  bottom: 10%;
  left: -10%;
  animation-delay: -3s;
}

.hero__content {
  position: relative;
  z-index: 2;
  width: 100%;
}

.hero__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-full);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-secondary);
  margin-bottom: 24px;
  backdrop-filter: blur(10px);
}

.hero__badge-dot {
  width: 8px;
  height: 8px;
  background: var(--color-primary);
  border-radius: 50%;
  animation: pulse-glow 2s ease infinite;
  box-shadow: 0 0 10px var(--color-primary);
}

.hero__title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.04em;
  margin-bottom: 32px;
}

.hero__title-line {
  display: block;
  padding-bottom: 0.12em;
}

.hero__title-line.text-shimmer {
  overflow: visible;
}

.hero__subtitle {
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: var(--text-secondary);
  line-height: 1.7;
  max-width: 520px;
  margin-top: 8px;
  margin-bottom: 40px;
  min-height: 3.4em;
}

.hero__cursor {
  color: var(--color-primary);
  animation: blink 1s step-end infinite;
  font-weight: 300;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.hero__visual {
  position: relative;
}

.hero__image-wrapper {
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  aspect-ratio: 4/3;
  box-shadow: var(--shadow-lg), var(--shadow-glow);
}

.hero__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(92, 16, 156, 0.3) 0%, transparent 60%);
  mix-blend-mode: overlay;
}

.hero__float {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: var(--radius-md);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-primary);
  animation: float 4s ease-in-out infinite;
  box-shadow: var(--shadow-md);
}

.hero__float--1 {
  top: 10%;
  left: -10%;
  animation-delay: 0s;
}

.hero__float--2 {
  bottom: 20%;
  right: -5%;
  animation-delay: -1.5s;
  animation-name: floatReverse;
}

.hero__float--3 {
  bottom: -5%;
  left: 20%;
  animation-delay: -3s;
}

.hero__float-icon {
  font-size: 1.125rem;
}

.hero__scroll {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--text-muted);
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.hero__scroll-line {
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, var(--color-primary), transparent);
  animation: float 2s ease-in-out infinite;
}

@media (max-width: 1024px) {
  .hero__grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero__subtitle {
    margin-left: auto;
    margin-right: auto;
  }

  .hero__actions {
    justify-content: center;
  }

  .hero__visual {
    max-width: 600px;
    margin: 0 auto;
  }

  .hero__float--1 { left: 0; }
  .hero__float--2 { right: 0; }
}

@media (max-width: 480px) {
  .hero__actions {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
