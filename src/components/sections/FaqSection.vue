<script setup>
import { ref } from 'vue'
import { FAQ_ITEMS } from '../../data/content'
import SectionHeader from '../ui/SectionHeader.vue'

const openIndex = ref(null)

const toggle = (index) => {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section class="faq section" id="faq">
    <div class="container">
      <SectionHeader
        label="FAQ"
        title="Perguntas Frequentes"
        subtitle="Tire suas dúvidas sobre nossos serviços e processo de trabalho."
      />

      <div class="faq__list">
        <div
          v-for="(item, index) in FAQ_ITEMS"
          :key="index"
          class="faq__item glass"
          :class="{ 'faq__item--open': openIndex === index }"
          data-reveal
          :data-reveal-delay="index * 0.05"
        >
          <button
            class="faq__question"
            @click="toggle(index)"
            :aria-expanded="openIndex === index"
          >
            <span>{{ item.question }}</span>
            <span class="faq__icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </span>
          </button>
          <div class="faq__answer-wrapper">
            <div class="faq__answer">
              <p>{{ item.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  background: var(--bg-secondary);
}

.faq__list {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq__item {
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.faq__item--open {
  border-color: rgba(92, 16, 156, 0.3);
  box-shadow: var(--shadow-glow);
}

.faq__question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 28px;
  font-size: 1rem;
  font-weight: 600;
  text-align: left;
  color: var(--text-primary);
  transition: color var(--transition-fast);
}

.faq__item--open .faq__question {
  color: var(--color-primary);
}

.faq__icon {
  flex-shrink: 0;
  display: flex;
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.faq__item--open .faq__icon {
  transform: rotate(180deg);
}

.faq__answer-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.faq__item--open .faq__answer-wrapper {
  grid-template-rows: 1fr;
}

.faq__answer {
  overflow: hidden;
}

.faq__answer p {
  padding: 0 28px 24px;
  color: var(--text-secondary);
  font-size: 0.9375rem;
  line-height: 1.7;
}
</style>
