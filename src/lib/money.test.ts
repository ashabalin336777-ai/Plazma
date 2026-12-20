import { describe, expect, it } from 'vitest'
import { formatRub, sumMatched } from '@/lib/money'
import { order } from '@/data/order'
import type { OrderItem } from '@/types/order'

const NBSP = '\u00A0'

describe('formatRub', () => {
  it('выводит целые рубли с неразрывными пробелами', () => {
    expect(formatRub(13178600)).toBe(`131${NBSP}786${NBSP}₽`)
  })

  it('выводит копейки только при их наличии', () => {
    expect(formatRub(203800)).toBe(`2${NBSP}038${NBSP}₽`)
    expect(formatRub(20050)).toBe(`200,50${NBSP}₽`)
  })
})

describe('sumMatched', () => {
  it('сумма подобранных позиций равна итогу заявки в копейках', () => {
    expect(sumMatched(order.items)).toBe(order.totalKopecks)
    expect(order.totalKopecks).toBe(13178600)
  })

  it('считает только позиции со статусом matched', () => {
    const pending = order.items.find((item) => item.status === 'pending')
    expect(pending).toBeDefined()
    expect(sumMatched(order.items)).toBe(
      order.items
        .filter((item) => item.status === 'matched')
        .reduce((total, item) => total + (item.lineTotalKopecks ?? 0), 0),
    )
  })

  it('не считает ожидающую подбора позицию как ноль или сумму', () => {
    const items: OrderItem[] = [
      { ...order.items[0]!, status: 'matched' },
      { ...order.items[9]!, status: 'pending' },
    ]
    expect(sumMatched(items)).toBe(order.items[0]!.lineTotalKopecks)
  })

  it('бросает ошибку на подобранной позиции без суммы', () => {
    const broken: OrderItem[] = [{ ...order.items[0]!, lineTotalKopecks: null }]
    expect(() => sumMatched(broken)).toThrow()
  })
})

describe('данные заявки', () => {
  it('количество подобранных позиций совпадает с processedCount', () => {
    const matched = order.items.filter((item) => item.status === 'matched')
    expect(matched).toHaveLength(order.processedCount)
    expect(order.items).toHaveLength(order.totalCount)
  })

  it('сумма каждой подобранной позиции равна количеству умножить на цену', () => {
    for (const item of order.items) {
      if (item.status !== 'matched') continue
      expect(item.unitPriceKopecks! * item.quantity).toBe(item.lineTotalKopecks)
    }
  })
})
