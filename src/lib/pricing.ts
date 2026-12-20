import { sumMatched } from '@/lib/money'
import type { PendingOffer } from '@/data/pendingOffers'
import type { OrderItem } from '@/types/order'

export interface OfferPricing {
  /** Базовый итог по счёту: только подобранные позиции. Не меняется от выбора клиента. */
  baseKopecks: number
  /** Сумма по выбранному демо-варианту позиции 10; null, если вариант не выбран */
  offerLineKopecks: number | null
  /** Расчёт с учётом выбранного варианта (демо); null, если вариант не выбран */
  withOfferKopecks: number | null
}

export function buildOfferPricing(items: readonly OrderItem[], offer: PendingOffer | null): OfferPricing {
  const baseKopecks = sumMatched(items)
  if (offer === null) {
    return { baseKopecks, offerLineKopecks: null, withOfferKopecks: null }
  }

  const pending = items.find((item) => item.status === 'pending')
  if (!pending) {
    throw new Error('В заявке нет позиции, ожидающей подбора')
  }

  const offerLineKopecks = offer.unitPriceKopecks * pending.quantity
  return {
    baseKopecks,
    offerLineKopecks,
    withOfferKopecks: baseKopecks + offerLineKopecks,
  }
}

export interface ShippingGroup {
  /** Срок из данных; null — позиция ещё без срока */
  eta: string | null
  count: number
}

/**
 * Группировка позиций по сроку отгрузки. Позиция без подбора попадает в группу `eta: null`,
 * пока клиент не выбрал демо-вариант: тогда её срок берётся из варианта.
 */
export function buildShippingGroups(items: readonly OrderItem[], offer: PendingOffer | null): ShippingGroup[] {
  const counts = new Map<string, number>()
  let unknown = 0

  for (const item of items) {
    const eta = item.status === 'matched' ? item.shippingEta : (offer?.shippingEta ?? null)
    if (eta === null) {
      unknown += 1
      continue
    }
    counts.set(eta, (counts.get(eta) ?? 0) + 1)
  }

  const groups: ShippingGroup[] = [...counts.entries()].map(([eta, count]) => ({ eta, count }))
  if (unknown > 0) groups.push({ eta: null, count: unknown })
  return groups
}
