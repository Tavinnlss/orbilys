<script setup>
import SectionHeader from '../ui/SectionHeader.vue'
import MouseGlow from '../ui/MouseGlow.vue'
</script>

<template>
  <section class="about section">
    <div class="about__glow" aria-hidden="true" />
    <MouseGlow class="container">
      <div class="about__grid">
        <div class="about__visual" data-reveal data-reveal-scale="0.85">
          <div class="about__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
              alt="Equipe de tecnologia"
              loading="lazy"
              class="about__image"
            />
            <div class="about__image-border" aria-hidden="true" />
          </div>
          <div class="about__stat-card glass" data-reveal data-reveal-delay="0.3">
            <span class="about__stat-number gradient-text">12+</span>
            <span class="about__stat-label">Anos de experiência</span>
          </div>
        </div>

        <div class="about__content">
          <SectionHeader
            label="Sobre nós"
            title="Construímos o futuro digital das empresas"
            align="left"
          />

          <p class="about__text" data-reveal data-reveal-delay="0.1">
            Somos uma empresa de tecnologia especializada em desenvolvimento de sistemas
            inteligentes. Combinamos design excepcional, engenharia de software de ponta
            e metodologias ágeis para entregar soluções que transformam negócios.
          </p>
          <p class="about__text" data-reveal data-reveal-delay="0.2">
            Nossa missão é democratizar o acesso à tecnologia de alto nível, permitindo
            que empresas de todos os portes inovem, automatizem e cresçam de forma sustentável.
          </p>

          <div class="about__cards">
            <div class="about__card glass" data-reveal data-reveal-delay="0.1">
              <div class="about__card-icon">🎯</div>
              <h3>Missão</h3>
              <p>Entregar soluções digitais que geram impacto real nos negócios dos nossos clientes.</p>
            </div>
            <div class="about__card glass" data-reveal data-reveal-delay="0.2">
              <div class="about__card-icon">👁️</div>
              <h3>Visão</h3>
              <p>Ser referência em desenvolvimento de sistemas inteligentes na América Latina.</p>
            </div>
            <div class="about__card glass" data-reveal data-reveal-delay="0.3">
              <div class="about__card-icon">💎</div>
              <h3>Valores</h3>
              <p>Inovação, excelência, transparência e compromisso com resultados mensuráveis.</p>
            </div>
          </div>
        </div>
      </div>
    </MouseGlow>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  background: var(--bg-secondary);
}

.about__glow {
  position: absolute;
  top: 50%;
  left: 0;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(92, 16, 156, 0.1), transparent 70%);
  transform: translateY(-50%);
  pointer-events: none;
}

.about__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.about__visual {
  position: relative;
}

.about__image-wrapper {
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
}

.about__image {
  width: 100%;
  aspect-ratio: 4/5;
  object-fit: cover;
}

.about__image-border {
  position: absolute;
  inset: -2px;
  border-radius: var(--radius-xl);
  background: var(--gradient-primary);
  z-index: -1;
  opacity: 0.5;
}

.about__stat-card {
  position: absolute;
  bottom: -20px;
  right: -20px;
  padding: 24px 32px;
  border-radius: var(--radius-lg);
  text-align: center;
  box-shadow: var(--shadow-lg);
}

.about__stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1;
}

.about__stat-label {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  margin-top: 4px;
}

.about__content :deep(.section-header) {
  margin-bottom: 32px;
}

.about__text {
  color: var(--text-secondary);
  font-size: 1.0625rem;
  line-height: 1.8;
  margin-bottom: 20px;
}

.about__cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 40px;
}

.about__card {
  padding: 24px;
  border-radius: var(--radius-md);
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}

.about__card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-glow);
}

.about__card-icon {
  font-size: 1.5rem;
  margin-bottom: 12px;
}

.about__card h3 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 8px;
}

.about__card p {
  font-size: 0.8125rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .about__grid {
    grid-template-columns: 1fr;
    gap: 60px;
  }

  .about__cards {
    grid-template-columns: 1fr;
  }
}
</style>
