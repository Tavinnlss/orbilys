<script setup>
import AppButton from '../ui/AppButton.vue'
</script>

<template>
  <section class="cta section">
    <div class="cta__bg">
      <img
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80"
        alt=""
        loading="lazy"
        class="cta__bg-image"
        aria-hidden="true"
      />
      <div class="cta__overlay" aria-hidden="true" />
      <div class="cta__glow" aria-hidden="true" />
    </div>

    <div class="container cta__content" data-reveal>
      <h2 class="cta__title">
        Pronto para transformar sua
        <span class="gradient-text">ideia em realidade?</span>
      </h2>
      <p class="cta__subtitle">
        Entre em contato e descubra como podemos impulsionar o crescimento do seu negócio com tecnologia de ponta.
      </p>
      <AppButton variant="primary" size="lg" href="#contato">
        Solicitar Orçamento
      </AppButton>
    </div>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  padding: clamp(100px, 15vw, 200px) 0;
  overflow: hidden;
}

.cta__bg {
  position: absolute;
  inset: 0;
}

.cta__bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cta__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(5, 5, 5, 0.92) 0%,
    rgba(92, 16, 156, 0.7) 50%,
    rgba(5, 5, 5, 0.92) 100%
  );
}

[data-theme="light"] .cta__overlay {
  background: linear-gradient(
    135deg,
    rgba(250, 250, 250, 0.95) 0%,
    rgba(92, 16, 156, 0.6) 50%,
    rgba(250, 250, 250, 0.95) 100%
  );
}

.cta__glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(155, 77, 255, 0.2), transparent 70%);
  pointer-events: none;
}

.cta__content {
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 700px;
}

.cta__title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 20px;
}

.cta__subtitle {
  font-size: clamp(1rem, 2vw, 1.125rem);
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 40px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}
</style>
