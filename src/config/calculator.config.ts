import type { Step } from '@/types/calculator'

/** Базовая цена веб-виджета */
export const BASE_PRICE = 49_000

/** Конфигурация всех шагов калькулятора */
export const CALCULATOR_STEPS: Step[] = [
  {
    id: 'platform',
    title: 'Площадка размещения',
    description: 'Выберите, где будет работать чат-бот',
    multiple: false,
    options: [
      {
        id: 'web',
        label: 'Веб-виджет на сайте',
        description: 'Классический виджет на вашем сайте',
        price: BASE_PRICE,
        coefficient: 1.0,
      },
      {
        id: 'web-telegram',
        label: 'Сайт + Telegram (омниканальность)',
        description: 'Единый бот для сайта и Telegram',
        price: BASE_PRICE,
        coefficient: 1.25,
      },
    ],
  },
  {
    id: 'content',
    title: 'Подготовка контента и базы знаний',
    description: 'Насколько готова ваша база знаний',
    multiple: false,
    options: [
      {
        id: 'ready',
        label: 'У клиента есть готовая структура',
        price: 0,
      },
      {
        id: 'structure',
        label: 'Нужна структуризация',
        price: 15_000,
      },
      {
        id: 'from-scratch',
        label: 'Разработка с нуля',
        price: 30_000,
      },
    ],
  },
  {
    id: 'integrations',
    title: 'Интеграции и сбор данных',
    description: 'Нужны ли дополнительные интеграции',
    multiple: false,
    options: [
      {
        id: 'none',
        label: 'Без интеграций',
        price: 0,
      },
      {
        id: 'leads',
        label: 'Сбор лидов (Telegram / Email)',
        price: 10_000,
      },
      {
        id: 'crm',
        label: 'Интеграция с CRM (AmoCRM / Bitrix24)',
        price: 25_000,
      },
    ],
  },
  {
    id: 'addons',
    title: 'Расширения функционала',
    description: 'Можно выбрать несколько вариантов',
    multiple: true,
    options: [
      {
        id: 'live-chat',
        label: 'Передача диалога живому оператору (Live Chat Fallback)',
        price: 15_000,
      },
      {
        id: 'analytics',
        label: 'Сквозная аналитика и дашборд',
        price: 20_000,
      },
      {
        id: 'custom-design',
        label: 'Кастомный дизайн виджета',
        price: 15_000,
      },
      {
        id: 'voice',
        label: 'Аудиоввод (голосовой ввод вопросов)',
        price: 10_000,
      },
    ],
  },
  {
    id: 'support',
    title: 'Техническая поддержка',
    description: 'Ежемесячное сопровождение',
    multiple: false,
    options: [
      {
        id: 'none',
        label: 'Не требуется',
        price: 0,
      },
      {
        id: 'basic',
        label: 'BASIC (до 1 часа/мес)',
        price: 11_990,
      },
      {
        id: 'standard',
        label: 'STANDARD (до 3 часов/мес)',
        price: 19_990,
      },
    ],
  },
]

/** Порядок шагов (без финального экрана) */
export const STEP_ORDER = ['platform', 'content', 'integrations', 'addons', 'support'] as const
