<script setup>
import { ref } from 'vue'
import { useMouseGlow } from '../../composables/useMouseGlow'

const containerRef = ref(null)
const { glowX, glowY, isActive } = useMouseGlow(containerRef)
</script>

<template>
  <div ref="containerRef" class="mouse-glow-container">
    <div
      class="mouse-glow"
      :class="{ 'mouse-glow--active': isActive }"
      :style="{ left: `${glowX}%`, top: `${glowY}%` }"
      aria-hidden="true"
    />
    <slot />
  </div>
</template>

<style scoped>
.mouse-glow-container {
  position: relative;
  overflow: hidden;
}

.mouse-glow {
  position: absolute;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(92, 16, 156, 0.15) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  pointer-events: none;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.4s ease;
  filter: blur(40px);
}

.mouse-glow--active {
  opacity: 1;
}
</style>
