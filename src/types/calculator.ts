/** Идентификаторы шагов калькулятора */
export type StepId = 'platform' | 'content' | 'integrations' | 'addons' | 'support' | 'result'

/** Вариант выбора на шаге */
export interface Option {
  /** Уникальный ключ варианта */
  id: string
  /** Отображаемое название */
  label: string
  /** Описание (опционально) */
  description?: string
  /** Цена в рублях (целое число). Для поддержки — цена в месяц */
  price: number
  /** Коэффициент (используется только для platform) */
  coefficient?: number
}

/** Конфигурация одного шага */
export interface Step {
  id: StepId
  title: string
  description?: string
  /** Можно ли выбирать несколько вариантов */
  multiple: boolean
  options: Option[]
}

/** Выбранные пользователем значения */
export interface CalculatorState {
  platform: string | null
  content: string | null
  integrations: string | null
  /** Множественный выбор */
  addons: string[]
  support: string | null
}

/** Результат расчёта */
export interface CalculationResult {
  /** Итоговая стоимость разработки (руб.) */
  developmentTotal: number
  /** Ежемесячная стоимость поддержки (руб./мес) */
  supportMonthly: number
  /** Детализация по шагам (для отладки и отображения) */
  breakdown: {
    platformBase: number
    platformCoefficient: number
    content: number
    integrations: number
    addons: number
    support: number
  }
}
