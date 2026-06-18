<script setup>
defineProps({
  label: { type: String, default: '' },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  align: { type: String, default: 'center' },
  gradient: { type: Boolean, default: false },
})
</script>

<template>
  <div class="section-header" :class="[`section-header--${align}`]" data-reveal>
    <span v-if="label" class="section-label">{{ label }}</span>
    <h2 class="section-title" :class="{ 'gradient-text': gradient }">
      <slot name="title">{{ title }}</slot>
    </h2>
    <p v-if="subtitle || $slots.subtitle" class="section-subtitle">
      <slot name="subtitle">{{ subtitle }}</slot>
    </p>
  </div>
</template>

<style scoped>
.section-header {
  margin-bottom: clamp(40px, 6vw, 80px);
}

.section-header--center {
  text-align: center;
}

.section-header--center .section-label {
  justify-content: center;
}

.section-header--center .section-subtitle {
  margin-left: auto;
  margin-right: auto;
}

.section-header--left {
  text-align: left;
}
</style>
