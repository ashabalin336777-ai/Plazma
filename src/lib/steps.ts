import type { DemoStateConfig } from '@/data/states'

export type StepStatus = 'done' | 'current' | 'upcoming' | 'attention'

export interface StepView {
  title: string
  subtitle: string | null
  status: StepStatus
}

export const STEP_TITLES = [
  'Заявка принята',
  'Подбор позиций',
  'Счёт сформирован',
  'Оплата и отгрузка',
  'Заказ выполнен',
] as const

/**
 * Превращает конфиг состояния в пять этапов степпера.
 * Пройденные этапы — done; текущий — current, либо attention, если нужно действие покупателя.
 */
export function buildSteps(
  config: DemoStateConfig,
  counts: { processed: number; total: number },
  invoiceNumber: string,
): StepView[] {
  return STEP_TITLES.map((title, index) => {
    const n = index + 1
    let status: StepStatus
    if (config.finished || n < config.activeStep) {
      status = 'done'
    } else if (n === config.activeStep) {
      status = config.actionRequired ? 'attention' : 'current'
    } else {
      status = 'upcoming'
    }

    let subtitle: string | null = null
    if (n === 2) subtitle = `${counts.processed} из ${counts.total}`
    if (n === 3) subtitle = invoiceNumber
    if (n === 4) subtitle = config.step4Subtitle

    return { title, subtitle, status }
  })
}
