import { ref, onMounted, onUnmounted } from 'vue'

export function useTypewriter(text, speed = 80) {
  const displayText = ref('')
  const isComplete = ref(false)
  let index = 0
  let timer

  onMounted(() => {
    const type = () => {
      if (index < text.length) {
        displayText.value += text.charAt(index)
        index++
        timer = setTimeout(type, speed)
      } else {
        isComplete.value = true
      }
    }
    timer = setTimeout(type, 800)
  })

  onUnmounted(() => {
    clearTimeout(timer)
  })

  return { displayText, isComplete }
}
