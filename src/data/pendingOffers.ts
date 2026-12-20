// Демо-предложения поставщиков для позиции №10 («Тройник DN160/110 45°», 4 шт.).
// Условные варианты для прототипа: поставщики, артикулы и цены вымышленные.
// Выбор клиента не меняет базовый итог по счёту DEMO-853933 (9 позиций, 131 786 ₽).

export const PENDING_ITEM_ID = 10

export interface PendingOffer {
  id: 'offer-a' | 'offer-b' | 'offer-c'
  supplierName: string
  /** Бейдж преимущества */
  badge: string
  productName: string
  sku: string
  unitPriceKopecks: number
  shippingEta: string
  comment: string
}

export const PENDING_OFFERS: readonly PendingOffer[] = [
  {
    id: 'offer-a',
    supplierName: 'СантехКомплект',
    badge: 'Быстрая отгрузка',
    productName: 'Тройник ПВХ Sinikon DN160/110 45°',
    sku: 'DEMO-010A',
    unitPriceKopecks: 149000,
    shippingEta: '2-3 рабочих дня после оплаты',
    comment: 'В наличии на складе, совпадает по сроку с основной партией',
  },
  {
    id: 'offer-b',
    supplierName: 'ТрубОпт',
    badge: 'Оптимальный баланс',
    productName: 'Тройник ПВХ Ostendorf DN160/110 45°',
    sku: 'DEMO-010B',
    unitPriceKopecks: 132000,
    shippingEta: '3-5 рабочих дней после оплаты',
    comment: 'Поставка со склада партнёра',
  },
  {
    id: 'offer-c',
    supplierName: 'РегионПластик',
    badge: 'Минимальная цена',
    productName: 'Тройник НПВХ Политрон DN160/110 45°',
    sku: 'DEMO-010C',
    unitPriceKopecks: 115000,
    shippingEta: '5-7 рабочих дней после оплаты',
    comment: 'Под заказ, едет вместе с позициями 8–9',
  },
]

export const DEMO_OFFER_NOTE =
  'Приложенный учебный PDF-счёт DEMO-853933 сформирован на 9 базовых позиций (131 786 ₽). После подтверждения выбора по 10-й позиции менеджер сформирует обновлённый счёт или доп. счёт.'

export function findPendingOffer(id: string | null): PendingOffer | null {
  if (id === null) return null
  return PENDING_OFFERS.find((offer) => offer.id === id) ?? null
}
