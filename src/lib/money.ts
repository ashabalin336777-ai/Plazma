import type { OrderItem } from '@/types/order'

const NBSP = '\u00A0'

const formatterWhole = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})
const formatterKopecks = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

/**
 * Копейки → рубли для показа: `13178600` → `131 786 ₽`.
 * Копейки выводятся только если они есть: `203800` → `2 038 ₽`, `20050` → `200,50 ₽`.
 */
export function formatRub(kopecks: number): string {
  const rub = kopecks / 100
  const formatted = kopecks % 100 === 0 ? formatterWhole.format(rub) : formatterKopecks.format(rub)
  // Группы тысяч — неразрывные пробелы, чтобы сумма не переносилась по строкам
  return `${formatted.replace(/[\s\u202F]/g, NBSP)}${NBSP}₽`
}

/**
 * Как formatRub, но для позиции без цены (null) — прочерк, а не «0 ₽».
 */
export function formatRubOrDash(kopecks: number | null): string {
  return kopecks === null ? '—' : formatRub(kopecks)
}

/**
 * Сумма по подобранным позициям (status === "matched"), в копейках.
 * Позиции без статуса `matched` (ожидающие подбора) в сумму не входят.
 */
export function sumMatched(items: readonly OrderItem[]): number {
  return items
    .filter((item) => item.status === 'matched')
    .reduce((total, item) => {
      if (item.lineTotalKopecks === null) {
        throw new Error(`Позиция ${item.id} подобрана, но без суммы`)
      }
      return total + item.lineTotalKopecks
    }, 0)
}
