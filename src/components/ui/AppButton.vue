<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'md' },
  href: { type: String, default: null },
  tag: { type: String, default: 'button' },
})
</script>

<template>
  <component
    :is="href ? 'a' : tag"
    :href="href"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`]"
  >
    <span class="btn__content">
      <slot />
    </span>
    <span class="btn__glow" aria-hidden="true" />
  </component>
</template>

<style scoped>
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 600;
  border-radius: var(--radius-full);
  overflow: hidden;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
  white-space: nowrap;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn:active {
  transform: translateY(0);
}

.btn__content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn__glow {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity var(--transition-fast);
  border-radius: inherit;
}

.btn:hover .btn__glow {
  opacity: 1;
}

.btn--sm {
  padding: 10px 20px;
  font-size: 0.875rem;
}

.btn--md {
  padding: 14px 28px;
  font-size: 0.9375rem;
}

.btn--lg {
  padding: 18px 36px;
  font-size: 1rem;
}

.btn--primary {
  background: var(--gradient-primary);
  background-size: 200% auto;
  color: var(--color-white);
  box-shadow: var(--shadow-glow);
  animation: gradientShift 4s ease infinite;
}

.btn--primary .btn__glow {
  background: radial-gradient(circle at center, rgba(255,255,255,0.3), transparent 70%);
}

.btn--primary:hover {
  box-shadow: 0 0 60px rgba(92, 16, 156, 0.5);
}

.btn--secondary {
  background: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur));
  border: 1px solid var(--glass-border);
  color: var(--text-primary);
}

.btn--secondary:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-glow);
}

.btn--ghost {
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.btn--ghost:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}
</style>
