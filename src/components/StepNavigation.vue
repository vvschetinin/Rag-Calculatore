<script setup lang="ts">
defineProps<{
  isFirstStep: boolean
  canGoNext: boolean
  isLastStep: boolean
}>()

const emit = defineEmits<{
  prev: []
  next: []
}>()
</script>

<template>
  <div class="step-navigation">
    <button
      type="button"
      class="step-navigation__btn step-navigation__btn--secondary"
      :disabled="isFirstStep"
      @click="emit('prev')"
    >
      Назад
    </button>

    <button
      type="button"
      class="step-navigation__btn step-navigation__btn--primary"
      :disabled="!canGoNext"
      @click="emit('next')"
    >
      {{ isLastStep ? 'Показать результат' : 'Далее' }}
    </button>
  </div>
</template>

<style scoped>
.step-navigation {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2rem;
}

.step-navigation__btn {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
  border: none;
  font-family: inherit;
}

.step-navigation__btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.step-navigation__btn--secondary {
  background: #f3f4f6;
  color: #374151;
}

.step-navigation__btn--secondary:hover:not(:disabled) {
  background: #e5e7eb;
}

.step-navigation__btn--primary {
  background: #3b82f6;
  color: #fff;
}

.step-navigation__btn--primary:hover:not(:disabled) {
  background: #2563eb;
}

.step-navigation__btn:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
</style>
