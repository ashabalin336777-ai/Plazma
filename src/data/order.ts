import raw from './order.json'
import type { Order } from '@/types/order'

/** Учебная заявка №853933 (статический JSON, суммы в копейках). */
export const order = raw as Order

export function findOrderItem(id: number) {
  return order.items.find((item) => item.id === id) ?? null
}
