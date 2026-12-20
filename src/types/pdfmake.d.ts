// pdfmake 0.3 не поставляет TypeScript-типы. Объявляем только то, что используем.
declare module 'pdfmake' {
  export interface PdfFontFamily {
    normal: Uint8Array
    bold: Uint8Array
    italics: Uint8Array
    bolditalics: Uint8Array
  }

  export interface PdfMakeInstance {
    addFonts(fonts: Record<string, PdfFontFamily>): void
    createPdf(documentDefinition: object): { getBuffer(): Promise<Uint8Array> }
  }

  const pdfMake: PdfMakeInstance
  export default pdfMake
}
