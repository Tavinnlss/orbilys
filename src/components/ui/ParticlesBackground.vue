<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
let animationId
let particles = []
let handleResize

const initParticles = (canvas) => {
  const count = window.innerWidth < 768 ? 40 : 80
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2 + 0.5,
    speedX: (Math.random() - 0.5) * 0.3,
    speedY: (Math.random() - 0.5) * 0.3,
    opacity: Math.random() * 0.5 + 0.1,
    pulse: Math.random() * Math.PI * 2,
  }))
}

const resize = (canvas) => {
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  initParticles(canvas)
}

const animate = (canvas, ctx) => {
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  particles.forEach((p) => {
    p.x += p.speedX
    p.y += p.speedY
    p.pulse += 0.02

    if (p.x < 0) p.x = canvas.width
    if (p.x > canvas.width) p.x = 0
    if (p.y < 0) p.y = canvas.height
    if (p.y > canvas.height) p.y = 0

    const opacity = p.opacity * (0.5 + 0.5 * Math.sin(p.pulse))
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(155, 77, 255, ${opacity})`
    ctx.fill()

    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(92, 16, 156, ${opacity * 0.15})`
    ctx.fill()
  })

  animationId = requestAnimationFrame(() => animate(canvas, ctx))
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  resize(canvas)

  handleResize = () => resize(canvas)
  window.addEventListener('resize', handleResize)
  animate(canvas, ctx)
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
  if (handleResize) window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <canvas ref="canvasRef" class="particles" aria-hidden="true" />
</template>

<style scoped>
.particles {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: 0.6;
}
</style>
