import { ref, onMounted, onUnmounted } from 'vue'

export function useMouseGlow(containerRef) {
  const glowX = ref(50)
  const glowY = ref(50)
  const isActive = ref(false)

  const handleMove = (e) => {
    if (!containerRef.value) return
    const rect = containerRef.value.getBoundingClientRect()
    glowX.value = ((e.clientX - rect.left) / rect.width) * 100
    glowY.value = ((e.clientY - rect.top) / rect.height) * 100
    isActive.value = true
  }

  const handleLeave = () => {
    isActive.value = false
  }

  onMounted(() => {
    const el = containerRef.value
    if (!el) return
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
  })

  onUnmounted(() => {
    const el = containerRef.value
    if (!el) return
    el.removeEventListener('mousemove', handleMove)
    el.removeEventListener('mouseleave', handleLeave)
  })

  return { glowX, glowY, isActive }
}
