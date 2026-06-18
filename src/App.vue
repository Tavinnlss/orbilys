<script setup>
import { ref } from 'vue'
import { useSmoothScroll } from './composables/useSmoothScroll'
import { useScrollReveal, useParallax } from './composables/useScrollReveal'
import { useTheme } from './composables/useTheme'

import ParticlesBackground from './components/ui/ParticlesBackground.vue'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import WordCarousel from './components/sections/WordCarousel.vue'
import ImageCarousel from './components/sections/ImageCarousel.vue'
import AboutSection from './components/sections/AboutSection.vue'
import ResourcesSection from './components/sections/ResourcesSection.vue'
import DifferentialsSection from './components/sections/DifferentialsSection.vue'
import PartnersSection from './components/sections/PartnersSection.vue'
import StatsSection from './components/sections/StatsSection.vue'
import ProcessSection from './components/sections/ProcessSection.vue'
import FaqSection from './components/sections/FaqSection.vue'
import CtaSection from './components/sections/CtaSection.vue'

useTheme()
useSmoothScroll()

const mainRef = ref(null)
useScrollReveal(mainRef)
useParallax(mainRef)
</script>

<template>
  <ParticlesBackground />
  <AppHeader />
  <main ref="mainRef">
    <HeroSection />
    <WordCarousel />
    <ImageCarousel />
    <AboutSection />
    <ResourcesSection />
    <DifferentialsSection />
    <PartnersSection />
    <StatsSection />
    <ProcessSection />
    <FaqSection />
    <CtaSection />
  </main>
  <AppFooter />
</template>

<style scoped>
main {
  position: relative;
  z-index: 1;
}
</style>
