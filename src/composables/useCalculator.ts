import { CALCULATOR_STEPS, STEP_ORDER } from '@/config/calculator.config'
import type { CalculationResult, CalculatorState, StepId } from '@/types/calculator'
import { computed, ref } from 'vue'

const initialState = (): CalculatorState => ({
  platform: null,
  content: null,
  integrations: null,
  addons: [],
  support: null,
})

export function useCalculator() {
  const currentStepIndex = ref(0)
  const state = ref<CalculatorState>(initialState())

  const currentStepId = computed<StepId>(() => {
    if (currentStepIndex.value >= STEP_ORDER.length) {
      return 'result'
    }
    return STEP_ORDER[currentStepIndex.value]
  })

  const currentStep = computed(() => {
    return CALCULATOR_STEPS.find((s) => s.id === currentStepId.value) ?? null
  })

  const isFirstStep = computed(() => currentStepIndex.value === 0)
  const isLastStep = computed(() => currentStepIndex.value === STEP_ORDER.length - 1)
  const isResultScreen = computed(() => currentStepId.value === 'result')

  const totalSteps = STEP_ORDER.length

  /** Проверка, можно ли перейти дальше */
  const canGoNext = computed(() => {
    const step = currentStep.value
    if (!step) return false

    if (step.multiple) {
      // Для addons можно идти дальше даже без выбора
      return true
    }

    const value = state.value[step.id as keyof CalculatorState]
    return value !== null && value !== undefined
  })

  /** Расчёт итоговой стоимости */
  const result = computed<CalculationResult>(() => {
    const platformOption = CALCULATOR_STEPS.find((s) => s.id === 'platform')?.options.find(
      (o) => o.id === state.value.platform
    )

    const contentOption = CALCULATOR_STEPS.find((s) => s.id === 'content')?.options.find(
      (o) => o.id === state.value.content
    )

    const integrationsOption = CALCULATOR_STEPS.find((s) => s.id === 'integrations')?.options.find(
      (o) => o.id === state.value.integrations
    )

    const supportOption = CALCULATOR_STEPS.find((s) => s.id === 'support')?.options.find(
      (o) => o.id === state.value.support
    )

    const selectedAddons =
      CALCULATOR_STEPS.find((s) => s.id === 'addons')?.options.filter((o) =>
        state.value.addons.includes(o.id)
      ) ?? []

    const platformBase = platformOption?.price ?? 0
    const platformCoefficient = platformOption?.coefficient ?? 1
    const content = contentOption?.price ?? 0
    const integrations = integrationsOption?.price ?? 0
    const addonsSum = selectedAddons.reduce((sum, o) => sum + o.price, 0)
    const support = supportOption?.price ?? 0

    const developmentTotal = Math.round(
      platformBase * platformCoefficient + content + integrations + addonsSum
    )

    return {
      developmentTotal,
      supportMonthly: support,
      breakdown: {
        platformBase,
        platformCoefficient,
        content,
        integrations,
        addons: addonsSum,
        support,
      },
    }
  })

  function selectOption(optionId: string) {
    const step = currentStep.value
    if (!step) return

    if (step.multiple) {
      const current = state.value.addons
      if (current.includes(optionId)) {
        state.value.addons = current.filter((id) => id !== optionId)
      } else {
        state.value.addons = [...current, optionId]
      }
    } else {
      // Одиночный выбор
      ;(state.value as Record<string, unknown>)[step.id] = optionId
    }
  }

  function isSelected(optionId: string): boolean {
    const step = currentStep.value
    if (!step) return false

    if (step.multiple) {
      return state.value.addons.includes(optionId)
    }

    return (state.value as Record<string, unknown>)[step.id] === optionId
  }

  function next() {
    if (!canGoNext.value) return
    if (currentStepIndex.value < STEP_ORDER.length) {
      currentStepIndex.value += 1
    }
  }

  function prev() {
    if (currentStepIndex.value > 0) {
      currentStepIndex.value -= 1
    }
  }

  function goToStep(index: number) {
    if (index >= 0 && index <= STEP_ORDER.length) {
      currentStepIndex.value = index
    }
  }

  function reset() {
    state.value = initialState()
    currentStepIndex.value = 0
  }

  return {
    // Состояние
    state,
    currentStepIndex,
    currentStepId,
    currentStep,
    isFirstStep,
    isLastStep,
    isResultScreen,
    totalSteps,
    canGoNext,
    result,

    // Методы
    selectOption,
    isSelected,
    next,
    prev,
    goToStep,
    reset,
  }
}
