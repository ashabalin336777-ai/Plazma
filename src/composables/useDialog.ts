import { onBeforeUnmount, onMounted } from 'vue'

/**
 * Общая логика модального окна: закрытие по Escape, блокировка прокрутки страницы,
 * фокус на кнопке закрытия при открытии. Вызывать внутри setup, пока окно смонтировано.
 */
export function useDialog(onClose: () => void, focusTarget: () => HTMLElement | null) {
  let previousOverflow = ''

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') onClose()
  }

  onMounted(() => {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
    focusTarget()?.focus()
  })

  onBeforeUnmount(() => {
    document.body.style.overflow = previousOverflow
    window.removeEventListener('keydown', onKeydown)
  })
}
