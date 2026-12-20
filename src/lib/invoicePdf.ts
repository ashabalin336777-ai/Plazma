import { order as defaultOrder } from '@/data/order'
import type { PendingOffer } from '@/data/pendingOffers'
import { buildOfferPricing } from '@/lib/pricing'
import type { Order, PaymentStatus } from '@/types/order'

// Обновлённый учебный счёт на 10 позиций, который формируется на клиенте.
// Исходный счёт /materials/invoice-demo.pdf (9 позиций, 131 786 ₽) остаётся без изменений.

export const UPDATED_INVOICE_FILENAME = 'invoice-demo-853933-10-items.pdf'
export const INVOICE_BANNER = 'УЧЕБНЫЙ СЧЁТ (ДЕМО) · НЕ ДЛЯ РЕАЛЬНЫХ ПЛАТЕЖЕЙ'

export interface InvoiceRow {
  position: number
  title: string
  subtitle: string
  quantity: string
  unitPrice: string
  lineTotal: string
  /** Строка с вариантом, выбранным клиентом (позиция 10) */
  isOffer: boolean
}

export interface UpdatedInvoiceModel {
  orderNumber: string
  /** Номер счёта, например DEMO-853933 */
  number: string
  banner: string
  supplierLine: string
  payer: {
    name: string
    inn: string
    kpp: string
    address: string
    email: string
  }
  rows: InvoiceRow[]
  baseKopecks: number
  offerLineKopecks: number
  totalKopecks: number
  paymentStatus: PaymentStatus
}

/**
 * Сумма в копейках → строка для PDF: `137 746,00`.
 * Разряды разделены неразрывными пробелами, чтобы число не переносилось.
 */
export function formatPdfAmount(kopecks: number): string {
  const sign = kopecks < 0 ? '-' : ''
  const abs = Math.abs(kopecks)
  const rub = Math.floor(abs / 100)
  const kop = abs % 100
  const grouped = String(rub).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')
  return `${sign}${grouped},${String(kop).padStart(2, '0')}`
}

/** Данные обновлённого счёта: 9 базовых позиций из заявки + выбранный вариант по позиции 10. */
export function buildUpdatedInvoiceModel(offer: PendingOffer, source: Order = defaultOrder): UpdatedInvoiceModel {
  const pricing = buildOfferPricing(source.items, offer)
  const rows: InvoiceRow[] = source.items.map((item) => {
    if (item.status === 'matched') {
      return {
        position: item.id,
        title: item.supplierName ?? item.clientName,
        subtitle: `арт. ${item.supplierSku ?? '—'}`,
        quantity: `${item.quantity} ${item.unit}`,
        unitPrice: formatPdfAmount(item.unitPriceKopecks ?? 0),
        lineTotal: formatPdfAmount(item.lineTotalKopecks ?? 0),
        isOffer: false,
      }
    }
    return {
      position: item.id,
      title: offer.productName,
      subtitle: `Поставщик: ${offer.supplierName} · арт. ${offer.sku}`,
      quantity: `${item.quantity} ${item.unit}`,
      unitPrice: formatPdfAmount(offer.unitPriceKopecks),
      lineTotal: formatPdfAmount(offer.unitPriceKopecks * item.quantity),
      isOffer: true,
    }
  })

  return {
    orderNumber: source.number,
    number: `DEMO-${source.number}`,
    banner: INVOICE_BANNER,
    supplierLine: 'Поставщик: ООО Учебный поставщик (вымышленная организация).',
    payer: {
      name: source.payer.name,
      inn: source.payer.inn,
      kpp: source.payer.kpp,
      address: source.payer.address,
      email: source.payer.email,
    },
    rows,
    baseKopecks: pricing.baseKopecks,
    offerLineKopecks: pricing.offerLineKopecks ?? 0,
    totalKopecks: pricing.withOfferKopecks ?? pricing.baseKopecks,
    paymentStatus: source.paymentStatus,
  }
}

/** Описание документа для pdfmake. Чистая функция, без обращения к браузеру. */
export function buildUpdatedInvoiceDocument(model: UpdatedInvoiceModel): object {
  const headerCell = (text: string, alignment: 'left' | 'right' = 'left') => ({
    text,
    style: 'th',
    alignment,
  })

  const tableBody = [
    [headerCell('№'), headerCell('Товар и поставщик'), headerCell('Кол-во', 'right'), headerCell('Цена, руб.', 'right'), headerCell('Сумма, руб.', 'right')],
    ...model.rows.map((row) => [
      { text: String(row.position), alignment: 'left' },
      {
        stack: [
          { text: row.title, bold: row.isOffer },
          { text: row.subtitle, style: 'muted' },
        ],
        fillColor: row.isOffer ? '#ebf5ff' : undefined,
      },
      { text: row.quantity, alignment: 'right' },
      { text: row.unitPrice, alignment: 'right' },
      { text: row.lineTotal, alignment: 'right' },
    ]),
  ]

  return {
    pageSize: 'A4',
    pageMargins: [40, 40, 40, 56],
    defaultStyle: { font: 'Roboto', fontSize: 9, lineHeight: 1.25 },
    info: { title: `Счёт ${model.number} (обновлённый, 10 позиций)` },
    footer: (currentPage: number, pageCount: number) => ({
      text: `Учебный счёт (демо) · стр. ${currentPage} из ${pageCount}`,
      alignment: 'center',
      style: 'muted',
      margin: [0, 16, 0, 0],
    }),
    styles: {
      th: { bold: true, color: '#4b5563' },
      muted: { color: '#5f6673', fontSize: 8 },
      h1: { fontSize: 15, bold: true, margin: [0, 10, 0, 2] },
      total: { fontSize: 12, bold: true },
    },
    content: [
      {
        table: {
          widths: ['*'],
          body: [
            [
              {
                text: model.banner,
                bold: true,
                color: '#9f580a',
                fillColor: '#fdf3e5',
                alignment: 'center',
                margin: [0, 6, 0, 6],
              },
            ],
          ],
        },
        layout: 'noBorders',
      },
      { text: `Счёт № ${model.number}`, style: 'h1' },
      { text: `Заявка №${model.orderNumber} · 10 позиций · выбор поставщика по позиции 10 (демо)`, style: 'muted', margin: [0, 0, 0, 12] },
      {
        columns: [
          {
            width: '*',
            stack: [
              { text: 'Поставщик', bold: true },
              { text: model.supplierLine },
            ],
          },
          {
            width: '*',
            stack: [
              { text: 'Плательщик', bold: true },
              { text: model.payer.name },
              { text: `ИНН ${model.payer.inn} / КПП ${model.payer.kpp}` },
              { text: model.payer.address },
              { text: model.payer.email },
            ],
          },
        ],
        margin: [0, 0, 0, 14],
      },
      {
        table: {
          headerRows: 1,
          widths: [22, '*', 70, 70, 80],
          body: tableBody,
        },
        layout: 'lightHorizontalLines',
        margin: [0, 0, 0, 12],
      },
      {
        columns: [
          { width: '*', text: '' },
          {
            width: 'auto',
            stack: [
              { text: `Итого: ${formatPdfAmount(model.totalKopecks)} руб.`, style: 'total', alignment: 'right' },
              {
                text: `в том числе: 9 позиций по счёту — ${formatPdfAmount(model.baseKopecks)} руб.; позиция 10 (демо) — ${formatPdfAmount(model.offerLineKopecks)} руб.`,
                style: 'muted',
                alignment: 'right',
                margin: [0, 4, 0, 0],
              },
            ],
          },
        ],
        margin: [0, 0, 0, 14],
      },
      { text: 'Учебная сумма; отдельное начисление НДС не предусмотрено.', style: 'muted' },
      { text: 'Банковские реквизиты не указаны: документ учебный. Счёт не предназначен для оплаты.', style: 'muted', margin: [0, 2, 0, 0] },
    ],
  }
}

export interface RobotoFonts {
  normal: Uint8Array
  bold: Uint8Array
  italics: Uint8Array
  bolditalics: Uint8Array
}

/**
 * Формирует PDF-файл. pdfmake подгружается лениво, шрифты передаются снаружи.
 * Возвращает байты файла, которые начинаются с `%PDF-`.
 */
export async function renderInvoicePdf(model: UpdatedInvoiceModel, fonts: RobotoFonts): Promise<Uint8Array> {
  const { default: pdfMake } = await import('pdfmake')
  pdfMake.addFonts({ Roboto: fonts })
  return pdfMake.createPdf(buildUpdatedInvoiceDocument(model)).getBuffer()
}
