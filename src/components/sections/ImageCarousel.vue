<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { CAROUSEL_IMAGES } from '../../data/content'
import SectionHeader from '../ui/SectionHeader.vue'

const currentIndex = ref(0)
let interval

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % CAROUSEL_IMAGES.length
}

onMounted(() => {
  interval = setInterval(next, 4000)
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>

<template>
  <section class="image-carousel section" id="solucoes">
    <div class="tech-grid" aria-hidden="true" />
    <div class="container">
      <SectionHeader
        label="Soluções"
        title="Tecnologia que impulsiona resultados"
        subtitle="Desenvolvemos soluções completas que transformam a operação do seu negócio."
      />

      <div class="carousel" data-reveal>
        <div class="carousel__main">
          <transition-group name="slide" tag="div" class="carousel__slides">
            <div
              v-for="(image, index) in CAROUSEL_IMAGES"
              v-show="index === currentIndex"
              :key="image.src"
              class="carousel__slide"
            >
              <img
                :src="image.src"
                :alt="image.alt"
                loading="lazy"
                class="carousel__image"
              />
              <div class="carousel__caption glass">
                <span>{{ image.alt }}</span>
              </div>
            </div>
          </transition-group>
        </div>

        <div class="carousel__thumbs">
          <button
            v-for="(image, index) in CAROUSEL_IMAGES"
            :key="`thumb-${index}`"
            class="carousel__thumb"
            :class="{ 'carousel__thumb--active': index === currentIndex }"
            @click="currentIndex = index"
            :aria-label="`Ver ${image.alt}`"
          >
            <img :src="image.src" :alt="image.alt" loading="lazy" />
          </button>
        </div>

        <div class="carousel__progress">
          <div
            class="carousel__progress-bar"
            :style="{ width: `${((currentIndex + 1) / CAROUSEL_IMAGES.length) * 100}%` }"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.image-carousel {
  position: relative;
}

.carousel {
  position: relative;
}

.carousel__main {
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  aspect-ratio: 16/7;
  box-shadow: var(--shadow-lg);
}

.carousel__slides {
  position: relative;
  width: 100%;
  height: 100%;
}

.carousel__slide {
  position: absolute;
  inset: 0;
}

.carousel__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel__caption {
  position: absolute;
  bottom: 24px;
  left: 24px;
  padding: 12px 24px;
  border-radius: var(--radius-full);
  font-size: 0.875rem;
  font-weight: 600;
}

.carousel__thumbs {
  display: flex;
  gap: 12px;
  margin-top: 20px;
  overflow-x: auto;
  padding-bottom: 8px;
  scrollbar-width: none;
}

.carousel__thumbs::-webkit-scrollbar {
  display: none;
}

.carousel__thumb {
  flex-shrink: 0;
  width: 80px;
  height: 56px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 2px solid transparent;
  opacity: 0.5;
  transition: opacity var(--transition-fast), border-color var(--transition-fast), transform var(--transition-fast);
}

.carousel__thumb:hover,
.carousel__thumb--active {
  opacity: 1;
  border-color: var(--color-primary);
  transform: scale(1.05);
}

.carousel__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel__progress {
  height: 3px;
  background: var(--border-color);
  border-radius: 2px;
  margin-top: 20px;
  overflow: hidden;
}

.carousel__progress-bar {
  height: 100%;
  background: var(--gradient-primary);
  border-radius: 2px;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: scale(1.05);
}

.slide-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

@media (max-width: 768px) {
  .carousel__main {
    aspect-ratio: 16/10;
  }

  .carousel__thumb {
    width: 60px;
    height: 42px;
  }
}
</style>
