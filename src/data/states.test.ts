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

  it('при выбранном варианте «В подборе» и «Счёт готов» тексты меняются', () => {
    expect(DEMO_STATES.matching.withOffer?.now).toContain('Выбран вариант поставщика по позиции 10')
    expect(DEMO_STATES.matching.withOffer?.next).toContain('Обновлённый счёт на 10 позиций')
    expect(DEMO_STATES.invoice_ready.withOffer?.now).toContain('обновлённый счёт на 10 позиций')
    expect(DEMO_STATES.invoice_ready.withOffer?.next).toContain('исходный на 9 позиций или обновлённый на 10')
  })

  it('варианты для «Оплачен» и «Выполнен» не задаются: там позиция 10 не упоминается', () => {
    expect(DEMO_STATES.paid.withOffer).toBeUndefined()
    expect(DEMO_STATES.completed.withOffer).toBeUndefined()
  })

  it('в выбранном варианте не остаётся фразы «ожидает подбора»', () => {
    expect(DEMO_STATES.matching.withOffer?.now).not.toContain('ожидает подбора')
    expect(DEMO_STATES.invoice_ready.withOffer?.now).not.toContain('вынесена в отдельное предложение')
  })
})
