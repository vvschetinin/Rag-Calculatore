<script setup lang="ts">
import type { Option } from '@/types/calculator'

const props = defineProps<{
  option: Option
  selected: boolean
  multiple?: boolean
}>()

const emit = defineEmits<{
  select: [id: string]
}>()

function onSelect() {
  emit('select', props.option.id)
}
</script>

<template>
  <button
    type="button"
    class="option-card"
    :class="{ 'is-selected': selected }"
    :aria-pressed="selected"
    @click="onSelect"
  >
    <span class="option-card__control" aria-hidden="true">
      <span v-if="multiple" class="option-card__checkbox">
        <span v-if="selected" class="option-card__checkmark">✓</span>
      </span>
      <span v-else class="option-card__radio">
        <span v-if="selected" class="option-card__dot"></span>
      </span>
    </span>

    <span class="option-card__content">
      <span class="option-card__label">{{ option.label }}</span>
      <span v-if="option.description" class="option-card__description">
        {{ option.description }}
      </span>
      <span v-if="option.price > 0" class="option-card__price">
        +{{ option.price.toLocaleString('ru-RU') }} ₽
        <template v-if="option.id === 'basic' || option.id === 'standard'">/мес</template>
      </span>
      <span
        v-else-if="option.price === 0 && !option.coefficient"
        class="option-card__price option-card__price--free"
      >
        Бесплатно
      </span>
    </span>
  </button>
</template>

<style scoped>
.option-card {
  display: flex;
  gap: 1rem;
  width: 100%;
  padding: 1rem 1.25rem;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  background: #fff;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
  font: inherit;
  color: inherit;
}

.option-card:hover {
  border-color: #93c5fd;
}

.option-card:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

.option-card.is-selected {
  border-color: #3b82f6;
  box-shadow: 0 0 0 1px #3b82f6;
  background: #eff6ff;
}

.option-card__control {
  flex-shrink: 0;
  margin-top: 0.15rem;
}

.option-card__radio,
.option-card__checkbox {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 2px solid #9ca3af;
  transition: all 0.15s ease;
}

.option-card__radio {
  border-radius: 50%;
}

.option-card__checkbox {
  border-radius: 4px;
}

.option-card.is-selected .option-card__radio,
.option-card.is-selected .option-card__checkbox {
  border-color: #3b82f6;
  background: #3b82f6;
}

.option-card__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #fff;
}

.option-card__checkmark {
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 1;
}

.option-card__content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
}

.option-card__label {
  font-weight: 600;
  font-size: 1rem;
}

.option-card__description {
  font-size: 0.875rem;
  color: #6b7280;
}

.option-card__price {
  font-size: 0.875rem;
  font-weight: 600;
  color: #059669;
  margin-top: 0.25rem;
}

.option-card__price--free {
  color: #6b7280;
}
</style>
