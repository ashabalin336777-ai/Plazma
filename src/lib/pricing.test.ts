import { describe, expect, it } from 'vitest'
import { order } from '@/data/order'
import { PENDING_OFFERS, findPendingOffer } from '@/data/pendingOffers'
import { buildOfferPricing, buildShippingGroups } from '@/lib/pricing'

const [offerA, offerB, offerC] = PENDING_OFFERS
const UNKNOWN = null

describe('buildOfferPricing', () => {
  it('без выбора базовый итог ровно 13 178 600 коп. (131 786 ₽)', () => {
    const pricing = buildOfferPricing(order.items, null)
    expect(pricing.baseKopecks).toBe(13178600)
    expect(pricing.offerLineKopecks).toBeNull()
    expect(pricing.withOfferKopecks).toBeNull()
  })

  it('выбор варианта не меняет базовый итог по счёту', () => {
    for (const offer of PENDING_OFFERS) {
      expect(buildOfferPricing(order.items, offer).baseKopecks).toBe(13178600)
    }
  })

  it('сумма по позиции 10 = цена за шт. × 4 шт.', () => {
    expect(buildOfferPricing(order.items, offerA!).offerLineKopecks).toBe(596000)
    expect(buildOfferPricing(order.items, offerB!).offerLineKopecks).toBe(528000)
    expect(buildOfferPricing(order.items, offerC!).offerLineKopecks).toBe(460000)
  })

  it('расчёт с учётом позиции 10 = базовый итог + сумма варианта', () => {
    expect(buildOfferPricing(order.items, offerA!).withOfferKopecks).toBe(13774600)
    expect(buildOfferPricing(order.items, offerB!).withOfferKopecks).toBe(13706600)
    expect(buildOfferPricing(order.items, offerC!).withOfferKopecks).toBe(13638600)
  })

  it('цены вариантов в копейках совпадают с описанием демо-предложений', () => {
    expect(offerA!.unitPriceKopecks).toBe(149000)
    expect(offerB!.unitPriceKopecks).toBe(132000)
    expect(offerC!.unitPriceKopecks).toBe(115000)
  })
})

describe('buildShippingGroups', () => {
  it('без выбора: 7 позиций по 2–3 дням, 2 по 5–7, 1 без срока', () => {
    expect(buildShippingGroups(order.items, null)).toEqual([
      { eta: '2-3 рабочих дня после оплаты', count: 7 },
      { eta: '5-7 рабочих дней после оплаты', count: 2 },
      { eta: UNKNOWN, count: 1 },
    ])
  })

  it('с выбором варианта срок позиции 10 берётся из варианта', () => {
    expect(buildShippingGroups(order.items, offerA!)).toEqual([
      { eta: '2-3 рабочих дня после оплаты', count: 8 },
      { eta: '5-7 рабочих дней после оплаты', count: 2 },
    ])
    expect(buildShippingGroups(order.items, offerC!)).toEqual([
      { eta: '2-3 рабочих дня после оплаты', count: 7 },
      { eta: '5-7 рабочих дней после оплаты', count: 3 },
    ])
  })

  it('число позиций в группах всегда равно числу позиций заявки', () => {
    for (const offer of [null, ...PENDING_OFFERS]) {
      const total = buildShippingGroups(order.items, offer).reduce((sum, group) => sum + group.count, 0)
      expect(total).toBe(order.totalCount)
    }
  })
})

describe('findPendingOffer', () => {
  it('возвращает null, если ничего не выбрано или id неизвестен', () => {
    expect(findPendingOffer(null)).toBeNull()
    expect(findPendingOffer('offer-x')).toBeNull()
    expect(findPendingOffer('offer-a')?.supplierName).toBe('СантехКомплект')
  })
})
