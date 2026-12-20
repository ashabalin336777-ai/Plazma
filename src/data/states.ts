import type { DemoStateKey, PaymentStatus } from '@/types/order'

export type Tone = 'neutral' | 'brand' | 'ok' | 'warn'

/**
 * Единый конфиг четырёх демо-состояний (см. docs/DESIGN_AND_SPEC.md §3.4).
 * Компоненты читают только эти поля — без веток `if (state === …)`.
 */
export interface DemoStateConfig {
  key: DemoStateKey
  /** Подпись в переключателе */
  switcherLabel: string
  /** Активный этап степпера (1..5). Для `finished` все этапы считаются пройденными. */
  activeStep: 1 | 2 | 3 | 4 | 5
  finished: boolean
  /** Динамическая подпись этапа 4 «Оплата и отгрузка» */
  step4Subtitle: string
  /** Пилюля «Обработка: …» */
  processingLabel: string
  processingTone: Tone
  /** Статус оплаты — отдельная ось; в прототипе задаётся состоянием */
  paymentStatus: PaymentStatus
  paymentTone: Tone
  /** Подпись блока итога */
  totalTitle: string
  /** «Что сейчас» */
  now: string
  /** «Что дальше» */
  next: string
  /**
   * Тексты «Что сейчас» / «Что дальше», когда клиент выбрал демо-вариант по позиции 10.
   * Не задано — тексты состояния не меняются.
   */
  withOffer?: { now: string; next: string }
  /** Нужно ли действие покупателя */
  actionRequired: boolean
  actionText: string | null
  /** Позиция 10 (status: pending): чип, пояснение и срок в зависимости от состояния */
  pendingChip: string
  pendingNote: string
  pendingEta: string
  /** Пояснение под итогом */
  totalNotice: string
}

const INVOICE_TOTAL_NOTICE =
  'Итог по счёту DEMO-853933 включает 9 позиций. Позиция 10 — Тройник DN160/110 45°, 4 шт. — в счёт не входит и придёт отдельным предложением.'

export const DEMO_STATE_KEYS: readonly DemoStateKey[] = [
  'matching',
  'invoice_ready',
  'paid',
  'completed',
]

export const DEFAULT_DEMO_STATE: DemoStateKey = 'matching'

export const DEMO_STATES: Record<DemoStateKey, DemoStateConfig> = {
  matching: {
    key: 'matching',
    switcherLabel: 'В подборе (9 из 10)',
    activeStep: 2,
    finished: false,
    step4Subtitle: 'Станет доступно после счёта',
    processingLabel: 'Подбор позиций',
    processingTone: 'brand',
    paymentStatus: 'unpaid',
    paymentTone: 'neutral',
    totalTitle: 'Предварительный итог',
    now: 'Подобрали 9 из 10 позиций. Итог по ним — 131 786 ₽. Позиция 10 ожидает подбора.',
    next: 'Предварительный счёт по 9 подобранным позициям уже можно скачать. После подбора тройника DN160/110 45° обновим итог и счёт.',
    withOffer: {
      now: 'Выбран вариант поставщика по позиции 10: все 10 позиций теперь с предложением. Исходный счёт на 9 позиций (131 786 ₽) сохранён.',
      next: 'Обновлённый счёт на 10 позиций можно скачать уже сейчас. Менеджер подтвердит выбранный вариант и выставит окончательный счёт.',
    },
    actionRequired: false,
    actionText: null,
    pendingChip: 'Ожидает подбора',
    pendingNote: 'Подбираем предложение',
    pendingEta: 'Определим после подбора',
    totalNotice:
      'Итог предварительный. Позиция 10 — Тройник DN160/110 45°, 4 шт. — ещё не оценена. Когда мы её подберём, сумма и срок могут измениться, и мы сообщим вам об этом.',
  },
  invoice_ready: {
    key: 'invoice_ready',
    switcherLabel: 'Счёт готов (9 из 10)',
    activeStep: 4,
    finished: false,
    step4Subtitle: 'Ожидает оплаты',
    processingLabel: 'Счёт сформирован',
    processingTone: 'brand',
    paymentStatus: 'unpaid',
    paymentTone: 'warn',
    totalTitle: 'Итого по счёту',
    now: 'Счёт DEMO-853933 на 131 786 ₽ сформирован. Позиция 10 вынесена в отдельное предложение.',
    next: 'Оплатите счёт. После оплаты начнём подготовку отгрузки.',
    withOffer: {
      now: 'Счёт DEMO-853933 на 131 786 ₽ сформирован. Выбран вариант по позиции 10: обновлённый счёт на 10 позиций тоже можно скачать.',
      next: 'Оплатите выбранный счёт: исходный на 9 позиций или обновлённый на 10. После оплаты начнём подготовку отгрузки.',
    },
    actionRequired: true,
    actionText: 'Нужно оплатить счёт',
    pendingChip: 'Отдельное предложение',
    pendingNote: 'Отдельное предложение — отправим дополнительным счётом',
    pendingEta: 'Уточним в отдельном предложении',
    totalNotice: INVOICE_TOTAL_NOTICE,
  },
  paid: {
    key: 'paid',
    switcherLabel: 'Оплачен',
    activeStep: 4,
    finished: false,
    step4Subtitle: 'Готовится к отгрузке',
    processingLabel: 'Готовится к отгрузке',
    processingTone: 'brand',
    paymentStatus: 'paid',
    paymentTone: 'ok',
    totalTitle: 'Итого по счёту',
    now: 'Оплата получена, собираем товар. Срок: 2–3 или 5–7 рабочих дней после оплаты, зависит от позиции.',
    next: 'Передадим заказ в доставку и сообщим вам.',
    actionRequired: false,
    actionText: null,
    pendingChip: 'Отдельное предложение',
    pendingNote: 'Отдельное предложение — отправим дополнительным счётом',
    pendingEta: 'Уточним в отдельном предложении',
    totalNotice: INVOICE_TOTAL_NOTICE,
  },
  completed: {
    key: 'completed',
    switcherLabel: 'Выполнен',
    activeStep: 5,
    finished: true,
    step4Subtitle: 'Отгружено',
    processingLabel: 'Заказ выполнен',
    processingTone: 'ok',
    paymentStatus: 'paid',
    paymentTone: 'ok',
    totalTitle: 'Итого по счёту',
    now: 'Заказ выполнен. Товар отгружен и получен.',
    next: 'Закрывающие документы — в разделе «Документы».',
    actionRequired: false,
    actionText: null,
    pendingChip: 'Отдельное предложение',
    pendingNote: 'Отдельное предложение — отправим дополнительным счётом',
    pendingEta: 'Уточним в отдельном предложении',
    totalNotice: INVOICE_TOTAL_NOTICE,
  },
}

export const PAYMENT_LABELS: Record<PaymentStatus, string> = {
  unpaid: 'Не оплачен',
  partial: 'Частично оплачен',
  paid: 'Оплачен',
}

export function isDemoStateKey(value: unknown): value is DemoStateKey {
  return typeof value === 'string' && (DEMO_STATE_KEYS as readonly string[]).includes(value)
}
