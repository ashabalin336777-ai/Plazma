import robotoRegularUrl from 'pdfmake/build/fonts/Roboto/Roboto-Regular.ttf?url'
import robotoMediumUrl from 'pdfmake/build/fonts/Roboto/Roboto-Medium.ttf?url'
import type { RobotoFonts } from '@/lib/invoicePdf'

// Roboto с полной кириллицей (включая ₽) лежит в собранном приложении, без внешних CDN.
// Файлы подтягиваются только при первом формировании счёта.
async function fetchBytes(url: string): Promise<Uint8Array> {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Не удалось загрузить шрифт: ${url}`)
  }
  return new Uint8Array(await response.arrayBuffer())
}

export async function loadRobotoFonts(): Promise<RobotoFonts> {
  const [regular, medium] = await Promise.all([fetchBytes(robotoRegularUrl), fetchBytes(robotoMediumUrl)])
  // Курсив в счёте не используется: подставляем обычное начертание
  return { normal: regular, bold: medium, italics: regular, bolditalics: medium }
}
