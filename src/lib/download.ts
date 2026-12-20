/** Сохраняет байты файла через временную ссылку, без серверной части. */
export function saveBytes(bytes: Uint8Array, filename: string, mimeType = 'application/pdf'): void {
  const blob = new Blob([new Uint8Array(bytes)], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  // Освобождаем память после того, как браузер начал загрузку
  setTimeout(() => URL.revokeObjectURL(url), 0)
}
