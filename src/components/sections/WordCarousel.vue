<script setup>
import { WORDS } from '../../data/content'

const words = [...WORDS, ...WORDS]
</script>

<template>
  <section class="word-carousel section">
    <div class="word-carousel__fade word-carousel__fade--left" aria-hidden="true" />
    <div class="word-carousel__fade word-carousel__fade--right" aria-hidden="true" />

    <div class="word-carousel__track" aria-hidden="true">
      <div class="word-carousel__inner">
        <span
          v-for="(word, i) in words"
          :key="`${word}-${i}`"
          class="word-carousel__word"
        >
          {{ word }}
          <span class="word-carousel__dot">◆</span>
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.word-carousel {
  padding: 40px 0;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
  overflow: hidden;
  position: relative;
}

.word-carousel__track {
  display: flex;
  overflow: hidden;
}

.word-carousel__inner {
  display: flex;
  align-items: center;
  gap: 48px;
  animation: marquee 40s linear infinite;
  white-space: nowrap;
}

.word-carousel__word {
  font-size: clamp(1.5rem, 4vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: transparent;
  -webkit-text-stroke: 1px var(--text-muted);
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 48px;
  transition: -webkit-text-stroke var(--transition-fast), color var(--transition-fast);
}

.word-carousel__word:hover {
  -webkit-text-stroke: 1px var(--color-primary);
  color: var(--color-primary);
}

.word-carousel__dot {
  font-size: 0.5em;
  color: var(--color-primary);
  -webkit-text-stroke: 0;
}

.word-carousel__fade {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 120px;
  z-index: 2;
  pointer-events: none;
}

.word-carousel__fade--left {
  left: 0;
  background: linear-gradient(to right, var(--bg-secondary), transparent);
}

.word-carousel__fade--right {
  right: 0;
  background: linear-gradient(to left, var(--bg-secondary), transparent);
}
</style>
