import { findOrderItem } from '@/data/order'
import type { OrderItem } from '@/types/order'

export type CatalogCategory = 'Трубы НПВХ' | 'Фитинги' | 'Арматура'

/** Встроенные SVG-схемы, без внешних картинок */
export type IllustrationKind =
  | 'pipe'
  | 'elbow45'
  | 'elbow87'
  | 'tee'
  | 'tee-reduced'
  | 'coupling'
  | 'cap'
  | 'check-valve'

export interface ProductSpec {
  label: string
  value: string
}

/** Карточка товара каталога. `id` совпадает с id позиции в заявке. */
export interface CatalogProduct {
  id: number
  title: string
  sku: string | null
  category: CatalogCategory
  description: string
  specs: ProductSpec[]
  illustration: IllustrationKind
}

export const CATALOG_CATEGORIES: readonly CatalogCategory[] = ['Трубы НПВХ', 'Фитинги', 'Арматура']

export const catalogProducts: CatalogProduct[] = [
  {
    id: 1,
    title: 'Труба ПВХ Sinikon DN110×3,2 SN4, 3000 мм',
    sku: 'DEMO-001',
    category: 'Трубы НПВХ',
    description: 'Труба ПВХ для наружной канализации. Жёсткость SN4, длина 3 м.',
    specs: [
      { label: 'Диаметр', value: 'DN110' },
      { label: 'Толщина стенки', value: '3,2 мм' },
      { label: 'Жёсткость', value: 'SN4' },
      { label: 'Длина', value: '3000 мм' },
    ],
    illustration: 'pipe',
  },
  {
    id: 2,
    title: 'Труба ПВХ для наружной канализации DN110 SN4, 2000 мм',
    sku: 'DEMO-002',
    category: 'Трубы НПВХ',
    description: 'Труба ПВХ для наружной канализации. Жёсткость SN4, длина 2 м.',
    specs: [
      { label: 'Диаметр', value: 'DN110' },
      { label: 'Жёсткость', value: 'SN4' },
      { label: 'Длина', value: '2000 мм' },
    ],
    illustration: 'pipe',
  },
  {
    id: 3,
    title: 'Отвод ПВХ для наружной канализации DN110, 45°',
    sku: 'DEMO-003',
    category: 'Фитинги',
    description: 'Отвод для поворота трассы наружной канализации на 45°.',
    specs: [
      { label: 'Диаметр', value: 'DN110' },
      { label: 'Угол', value: '45°' },
    ],
    illustration: 'elbow45',
  },
  {
    id: 4,
    title: 'Отвод ПВХ для наружной канализации DN110, 87°',
    sku: 'DEMO-004',
    category: 'Фитинги',
    description: 'Отвод для поворота трассы наружной канализации, близкий к прямому углу.',
    specs: [
      { label: 'Диаметр', value: 'DN110' },
      { label: 'Угол', value: '87°' },
    ],
    illustration: 'elbow87',
  },
  {
    id: 5,
    title: 'Тройник ПВХ для наружной канализации DN110, 45°',
    sku: 'DEMO-005',
    category: 'Фитинги',
    description: 'Тройник с отводом под 45° для подключения ветки к магистрали.',
    specs: [
      { label: 'Диаметр', value: 'DN110' },
      { label: 'Угол отвода', value: '45°' },
    ],
    illustration: 'tee',
  },
  {
    id: 6,
    title: 'Муфта ПВХ соединительная для наружной канализации DN110',
    sku: 'DEMO-006',
    category: 'Фитинги',
    description: 'Соединительная муфта для стыковки труб DN110.',
    specs: [
      { label: 'Диаметр', value: 'DN110' },
      { label: 'Тип', value: 'соединительная' },
    ],
    illustration: 'coupling',
  },
  {
    id: 7,
    title: 'Заглушка ПВХ для наружной канализации DN110',
    sku: 'DEMO-007',
    category: 'Фитинги',
    description: 'Заглушка для закрытия торца трубы DN110.',
    specs: [
      { label: 'Диаметр', value: 'DN110' },
      { label: 'Тип', value: 'заглушка' },
    ],
    illustration: 'cap',
  },
  {
    id: 8,
    title: 'Труба ПВХ для наружной канализации DN160 SN4, 3000 мм',
    sku: 'DEMO-008',
    category: 'Трубы НПВХ',
    description: 'Труба ПВХ для наружной канализации увеличенного диаметра. Жёсткость SN4, длина 3 м.',
    specs: [
      { label: 'Диаметр', value: 'DN160' },
      { label: 'Жёсткость', value: 'SN4' },
      { label: 'Длина', value: '3000 мм' },
    ],
    illustration: 'pipe',
  },
  {
    id: 9,
    title: 'Клапан обратный канализационный DN110',
    sku: 'DEMO-009',
    category: 'Арматура',
    description: 'Обратный клапан: не пропускает стоки в обратном направлении.',
    specs: [
      { label: 'Диаметр', value: 'DN110' },
      { label: 'Тип', value: 'обратный канализационный' },
    ],
    illustration: 'check-valve',
  },
  {
    id: 10,
    title: 'Тройник DN160/110 45°',
    sku: null,
    category: 'Фитинги',
    description:
      'Тройник с магистралью DN160 и отводом DN110 под 45°. Подбирается отдельно: предложение поставщика уточняется.',
    specs: [
      { label: 'Магистраль', value: 'DN160' },
      { label: 'Отвод', value: 'DN110' },
      { label: 'Угол отвода', value: '45°' },
    ],
    illustration: 'tee-reduced',
  },
]

export interface ProductView {
  product: CatalogProduct
  /** Позиция заявки покупателя с тем же id */
  item: OrderItem
  /** null — цена уточняется (позиция не оценена) */
  priceKopecks: number | null
  eta: string | null
  pending: boolean
}

export function getProductView(id: number): ProductView | null {
  const product = catalogProducts.find((p) => p.id === id)
  const item = findOrderItem(id)
  if (!product || !item) return null
  return {
    product,
    item,
    priceKopecks: item.unitPriceKopecks,
    eta: item.shippingEta,
    pending: item.status === 'pending',
  }
}
