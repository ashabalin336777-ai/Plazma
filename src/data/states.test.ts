import { describe, expect, it } from 'vitest'
import { DEMO_STATES } from '@/data/states'

describe('тексты демо-состояний', () => {
  it('на старте (matching) счёт по 9 позициям уже можно скачать', () => {
    expect(DEMO_STATES.matching.next).toBe(
      'Предварительный счёт по 9 подобранным позициям уже можно скачать. После подбора тройника DN160/110 45° обновим итог и счёт.',
    )
  })

  it('подпись второго состояния честно указывает 9 из 10', () => {
    expect(DEMO_STATES.invoice_ready.switcherLabel).toBe('Счёт готов (9 из 10)')
  })
})
