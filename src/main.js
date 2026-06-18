import { createApp } from 'vue'
import './assets/styles/main.css'
import App from './App.vue'

const THEME_KEY = 'nexus-theme'
const saved = localStorage.getItem(THEME_KEY)
const theme = saved === 'light' || saved === 'dark' ? saved : 'dark'
document.documentElement.setAttribute('data-theme', theme)

createApp(App).mount('#app')
