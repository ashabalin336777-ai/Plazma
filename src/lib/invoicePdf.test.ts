import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { order } from '@/data/order'
import { findPendingOffer } from '@/data/pendingOffers'
import {
  buildUpdatedInvoiceDocument,
  buildUpdatedInvoiceModel,
  formatPdfAmount,
  INVOICE_BANNER,
  renderInvoicePdf,
  UPDATED_INVOICE_FILENAME,
  type RobotoFonts,
} from '@/lib/invoicePdf'

const NBSP = '\u00A0'
const offerA = findPendingOffer('offer-a')!
const offerC = findPendingOffer('offer-c')!

function loadFontsFromPackage(): RobotoFonts {
  const dir = fileURLToPath(new URL('../../node_modules/pdfmake/build/fonts/Roboto/', import.meta.url))
  const regular = new Uint8Array(readFileSync(`${dir}Roboto-Regular.ttf`))
  const medium = new Uint8Array(readFileSync(`${dir}Roboto-Medium.ttf`))
  return { normal: regular, bold: medium, italics: regular, bolditalics: medium }
}

/** Текст всех строк документа, для проверки содержимого без разбора PDF-потока */
function collectText(node: unknown): string[] {
  if (typeof node === 'string') return [node]
  if (Array.isArray(node)) return node.flatMap(collectText)
  if (node !== null && typeof node === 'object') {
    return Object.values(node).flatMap((value) => collectText(value))
  }
  return []
}

describe('formatPdfAmount', () => {
  it('выводит копейки и неразрывные пробелы между разрядами', () => {
    expect(formatPdfAmount(13774600)).toBe(`137${NBSP}746,00`)
    expect(formatPdfAmount(13178600)).toBe(`131${NBSP}786,00`)
    expect(formatPdfAmount(20050)).toBe('200,50')
    expect(formatPdfAmount(0)).toBe('0,00')
  })
})

describe('buildUpdatedInvoiceModel', () => {
  it('содержит 10 позиций: 9 базовых и выбранная 10-я', () => {
    const model = buildUpdatedInvoiceModel(offerA, order)
    expect(model.rows).toHaveLength(10)
    expect(model.rows.filter((row) => row.isOffer)).toHaveLength(1)
    expect(model.rows[9]).toMatchObject({
      position: 10,
      title: offerA.productName,
      quantity: '4 шт.',
      unitPrice: `1${NBSP}490,00`,
      lineTotal: `5${NBSP}960,00`,
      isOffer: true,
    })
  })

  it('итог с учётом позиции 10 = 137 746,00 руб., базовые 9 позиций не меняются', () => {
    const model = buildUpdatedInvoiceModel(offerA, order)
    expect(model.baseKopecks).toBe(13178600)
    expect(model.offerLineKopecks).toBe(596000)
    expect(model.totalKopecks).toBe(13774600)
    expect(formatPdfAmount(model.totalKopecks)).toBe(`137${NBSP}746,00`)
  })

  it('сумма по базовым девяти позициям равна исходному счёту 131 786,00', () => {
    const model = buildUpdatedInvoiceModel(offerC, order)
    const baseRows = model.rows.filter((row) => !row.isOffer)
    expect(baseRows).toHaveLength(9)
    expect(model.baseKopecks).toBe(13178600)
    expect(model.totalKopecks).toBe(13638600)
  })

  it('номер счёта и заявка совпадают с исходными данными', () => {
    const model = buildUpdatedInvoiceModel(offerA, order)
    expect(model.number).toBe('DEMO-853933')
    expect(model.orderNumber).toBe(order.number)
    expect(model.payer.inn).toBe(order.payer.inn)
  })
})

describe('buildUpdatedInvoiceDocument', () => {
  it('содержит пометку учебного счёта и итог с учётом позиции 10', () => {
    const doc = buildUpdatedInvoiceDocument(buildUpdatedInvoiceModel(offerA, order))
    const text = collectText(doc).join('\n')
    expect(text).toContain(INVOICE_BANNER)
    expect(text).toContain(`Итого: 137${NBSP}746,00 руб.`)
    expect(text).toContain(`в том числе: 9 позиций по счёту — 131${NBSP}786,00 руб.; позиция 10 (демо) — 5${NBSP}960,00 руб.`)
  })

  it('использует шрифт Roboto с кириллицей по умолчанию', () => {
    const doc = buildUpdatedInvoiceDocument(buildUpdatedInvoiceModel(offerA, order)) as {
      defaultStyle: { font: string }
    }
    expect(doc.defaultStyle.font).toBe('Roboto')
  })

  it('имя файла для обновлённого счёта фиксировано', () => {
    expect(UPDATED_INVOICE_FILENAME).toBe('invoice-demo-853933-10-items.pdf')
  })
})

describe('renderInvoicePdf', () => {
  it('формирует валидный PDF-файл, начинающийся с %PDF-', async () => {
    const bytes = await renderInvoicePdf(buildUpdatedInvoiceModel(offerA, order), loadFontsFromPackage())
    const head = new TextDecoder().decode(bytes.subarray(0, 5))
    expect(head).toBe('%PDF-')
    expect(bytes.length).toBeGreaterThan(2000)
  }, 20000)
})
