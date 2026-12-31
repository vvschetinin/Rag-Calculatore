<script setup lang="ts">
import type { CalculationResult } from '@/types/calculator'

defineProps<{
  result: CalculationResult
}>()

const emit = defineEmits<{
  reset: []
  submit: []
}>()
</script>

<template>
  <section class="result-screen" aria-labelledby="result-title">
    <h2 id="result-title" class="result-screen__title" tabindex="-1">Расчёт стоимости</h2>

    <div class="result-screen__cards">
      <div class="result-screen__card">
        <p class="result-screen__label">Стоимость разработки</p>
        <p class="result-screen__value">{{ result.developmentTotal.toLocaleString('ru-RU') }} ₽</p>
      </div>

      <div class="result-screen__card">
        <p class="result-screen__label">Техподдержка</p>
        <p class="result-screen__value">
          <template v-if="result.supportMonthly > 0">
            {{ result.supportMonthly.toLocaleString('ru-RU') }} ₽/мес
          </template>
          <template v-else> Не требуется </template>
        </p>
      </div>
    </div>

    <div class="result-screen__actions">
      <button
        type="button"
        class="result-screen__btn result-screen__btn--primary"
        @click="emit('submit')"
      >
        Оставить заявку
      </button>

      <button
        type="button"
        class="result-screen__btn result-screen__btn--secondary"
        @click="emit('reset')"
      >
        Пересчитать
      </button>
    </div>
  </section>
</template>

<style scoped>
.result-screen {
  text-align: center;
}

.result-screen__title {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  outline: none;
}

.result-screen__cards {
  display: grid;
  gap: 1rem;
  margin-bottom: 2rem;
}

@media (min-width: 640px) {
  .result-screen__cards {
    grid-template-columns: 1fr 1fr;
  }
}

.result-screen__card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 1.5rem;
}

.result-screen__label {
  margin: 0 0 0.5rem;
  font-size: 0.875rem;
  color: #64748b;
}

.result-screen__value {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
}

.result-screen__actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

@media (min-width: 480px) {
  .result-screen__actions {
    flex-direction: row;
    justify-content: center;
  }
}

.result-screen__btn {
  padding: 0.875rem 1.75rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  font-family: inherit;
  transition: background-color 0.2s ease;
}

.result-screen__btn--primary {
  background: #3b82f6;
  color: #fff;
}

.result-screen__btn--primary:hover {
  background: #2563eb;
}

.result-screen__btn--secondary {
  background: #f1f5f9;
  color: #334155;
}

.result-screen__btn--secondary:hover {
  background: #e2e8f0;
}

.result-screen__btn:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
</style>
