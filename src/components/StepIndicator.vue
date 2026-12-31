<script setup lang="ts">
import { STEP_ORDER } from '@/config/calculator.config'
import type { StepId } from '@/types/calculator'
import { computed } from 'vue'

const props = defineProps<{
  currentStepId: StepId
  totalSteps: number
}>()

const currentIndex = computed(() => {
  if (props.currentStepId === 'result') return props.totalSteps
  return STEP_ORDER.indexOf(props.currentStepId as (typeof STEP_ORDER)[number])
})

const progressPercent = computed(() => {
  return Math.round((currentIndex.value / props.totalSteps) * 100)
})
</script>

<template>
  <nav class="step-indicator" aria-label="Прогресс заполнения калькулятора">
    <div
      class="step-indicator__bar"
      role="progressbar"
      :aria-valuenow="progressPercent"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div class="step-indicator__fill" :style="{ width: progressPercent + '%' }"></div>
    </div>

    <ol class="step-indicator__list">
      <li
        v-for="(stepId, index) in STEP_ORDER"
        :key="stepId"
        class="step-indicator__item"
        :class="{
          'is-active': index === currentIndex,
          'is-completed': index < currentIndex,
        }"
        :aria-current="index === currentIndex ? 'step' : undefined"
      >
        <span class="step-indicator__number">{{ index + 1 }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.step-indicator {
  margin-bottom: 2rem;
}

.step-indicator__bar {
  height: 6px;
  background: #e5e7eb;
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 1rem;
}

.step-indicator__fill {
  height: 100%;
  background: #3b82f6;
  border-radius: 999px;
  transition: width 0.3s ease;
}

.step-indicator__list {
  display: flex;
  justify-content: space-between;
  list-style: none;
  margin: 0;
  padding: 0;
}

.step-indicator__item {
  display: flex;
  align-items: center;
  justify-content: center;
}

.step-indicator__number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #e5e7eb;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: 600;
  transition: all 0.2s ease;
}

.step-indicator__item.is-active .step-indicator__number {
  background: #3b82f6;
  color: #fff;
}

.step-indicator__item.is-completed .step-indicator__number {
  background: #10b981;
  color: #fff;
}
</style>
