import { describe, expect, it } from 'vitest'
import { buildSteps, type StepStatus } from '@/lib/steps'
import { DEMO_STATES } from '@/data/states'
import type { DemoStateKey } from '@/types/order'

const counts = { processed: 9, total: 10 }
const invoice = 'DEMO-853933'

function statusesFor(key: DemoStateKey): StepStatus[] {
  return buildSteps(DEMO_STATES[key], counts, invoice).map((step) => step.status)
}

describe('buildSteps', () => {
  it('matching: этап 2 текущий, остальные по порядку', () => {
    expect(statusesFor('matching')).toEqual(['done', 'current', 'upcoming', 'upcoming', 'upcoming'])
  })

  it('invoice_ready: этап 4 требует действия покупателя (attention)', () => {
    expect(statusesFor('invoice_ready')).toEqual(['done', 'done', 'done', 'attention', 'upcoming'])
  })

  it('paid: этап 4 текущий без действия покупателя', () => {
    expect(statusesFor('paid')).toEqual(['done', 'done', 'done', 'current', 'upcoming'])
  })

  it('completed: все этапы пройдены', () => {
    expect(statusesFor('completed')).toEqual(['done', 'done', 'done', 'done', 'done'])
  })

  it('подпись этапа 2 берётся из счётчиков заявки', () => {
    const steps = buildSteps(DEMO_STATES.matching, counts, invoice)
    expect(steps[1]?.subtitle).toBe('9 из 10')
  })
})
