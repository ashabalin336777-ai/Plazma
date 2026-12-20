import { computed, ref } from 'vue'
import { findPendingOffer, type PendingOffer } from '@/data/pendingOffers'

// Выбор варианта живёт в памяти вкладки: при перезагрузке страницы сбрасывается
// и позиция 10 снова «Ожидает подбора».
const selectedId = ref<string | null>(null)

export function usePendingSelection() {
  const selectedOffer = computed<PendingOffer | null>(() => findPendingOffer(selectedId.value))

  function selectOffer(id: PendingOffer['id']) {
    selectedId.value = id
  }

  function clearSelection() {
    selectedId.value = null
  }

  return { selectedOffer, selectOffer, clearSelection }
}
