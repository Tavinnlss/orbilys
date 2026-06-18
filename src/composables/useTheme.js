import { ref } from 'vue'

const THEME_KEY = 'nexus-theme'
const theme = ref(
  localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'
)

export function useTheme() {
  const setTheme = (newTheme) => {
    document.body.classList.add('theme-transitioning')
    theme.value = newTheme
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem(THEME_KEY, newTheme)

    setTimeout(() => {
      document.body.classList.remove('theme-transitioning')
    }, 600)
  }

  const toggleTheme = () => {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return { theme, setTheme, toggleTheme }
}
