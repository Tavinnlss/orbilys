<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { NAV_LINKS } from '../../data/content'
import { getLogoSrc, LOGO_ALT } from '../../utils/logo'
import AppButton from '../ui/AppButton.vue'
import ThemeToggle from '../ui/ThemeToggle.vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const logoSrc = getLogoSrc()

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  document.body.style.overflow = isMobileMenuOpen.value ? 'hidden' : ''
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled, 'header--open': isMobileMenuOpen }">
    <div class="header__inner container">
      <a href="#home" class="header__logo" @click="closeMobileMenu">
        <img :src="logoSrc" :alt="LOGO_ALT" class="header__logo-img" loading="eager" />
      </a>

      <nav class="header__nav" :class="{ 'header__nav--open': isMobileMenuOpen }">
        <ul class="header__menu">
          <li v-for="link in NAV_LINKS" :key="link.href">
            <a :href="link.href" class="header__link" @click="closeMobileMenu">
              {{ link.label }}
            </a>
          </li>
        </ul>

        <div class="header__actions">
          <ThemeToggle />
          <AppButton variant="primary" size="sm" href="#contato">
            Solicitar Orçamento
          </AppButton>
        </div>
      </nav>

      <button
        class="header__burger"
        :class="{ 'header__burger--open': isMobileMenuOpen }"
        @click="toggleMobileMenu"
        :aria-expanded="isMobileMenuOpen"
        aria-label="Menu"
      >
        <span /><span /><span />
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: var(--header-height);
  transition: background var(--transition-base), backdrop-filter var(--transition-base), box-shadow var(--transition-base);
}

.header--scrolled {
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--glass-border);
  box-shadow: var(--shadow-sm);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.header__logo {
  position: relative;
  z-index: 10;
  flex-shrink: 0;
}

.header__logo-img {
  height: 40px;
  width: auto;
  object-fit: contain;
}

.header__logo-img:hover {
  opacity: 0.9;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.header__menu {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header__link {
  padding: 8px 14px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: var(--radius-sm);
  transition: color var(--transition-fast), background var(--transition-fast);
}

.header__link:hover {
  color: var(--text-primary);
  background: var(--glass-bg);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header__burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  z-index: 10;
}

.header__burger span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: transform var(--transition-base), opacity var(--transition-base);
}

.header__burger--open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.header__burger--open span:nth-child(2) {
  opacity: 0;
}

.header__burger--open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

@media (max-width: 1024px) {
  .header__burger {
    display: flex;
  }

  .header__nav {
    position: fixed;
    inset: 0;
    flex-direction: column;
    justify-content: center;
    gap: 40px;
    background: var(--bg-primary);
    opacity: 0;
    visibility: hidden;
    transition: opacity var(--transition-base), visibility var(--transition-base);
  }

  .header__nav--open {
    opacity: 1;
    visibility: visible;
  }

  .header__menu {
    flex-direction: column;
    gap: 8px;
  }

  .header__link {
    font-size: 1.25rem;
    padding: 12px 24px;
  }

  .header__actions {
    flex-direction: column;
    gap: 20px;
  }
}
</style>
