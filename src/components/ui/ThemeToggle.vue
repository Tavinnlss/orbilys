<script setup>
import { useTheme } from '../../composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <button
    class="theme-toggle"
    :class="{ 'theme-toggle--light': theme === 'light' }"
    @click="toggleTheme"
    :aria-label="theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'"
  >
    <span class="theme-toggle__track">
      <span class="theme-toggle__thumb">
        <span class="theme-toggle__icon theme-toggle__icon--sun">☀️</span>
        <span class="theme-toggle__icon theme-toggle__icon--moon">🌙</span>
      </span>
    </span>
    <span class="theme-toggle__label">
      {{ theme === 'dark' ? 'Tema Claro' : 'Tema Escuro' }}
    </span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px;
  border-radius: var(--radius-full);
  transition: opacity var(--transition-fast);
}

.theme-toggle:hover {
  opacity: 0.85;
}

.theme-toggle__track {
  position: relative;
  width: 52px;
  height: 28px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-full);
  backdrop-filter: blur(10px);
}

.theme-toggle__thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 22px;
  height: 22px;
  background: var(--gradient-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 2px 8px rgba(92, 16, 156, 0.4);
}

.theme-toggle--light .theme-toggle__thumb {
  transform: translateX(24px);
}

.theme-toggle__icon {
  position: absolute;
  font-size: 11px;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.theme-toggle__icon--sun {
  opacity: 1;
  transform: scale(1);
}

.theme-toggle__icon--moon {
  opacity: 0;
  transform: scale(0);
}

.theme-toggle--light .theme-toggle__icon--sun {
  opacity: 0;
  transform: scale(0);
}

.theme-toggle--light .theme-toggle__icon--moon {
  opacity: 1;
  transform: scale(1);
}

.theme-toggle__label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .theme-toggle__label {
    display: none;
  }
}
</style>
