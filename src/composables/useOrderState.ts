import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DEFAULT_DEMO_STATE, DEMO_STATES, isDemoStateKey, type DemoStateConfig } from '@/data/states'
import type { DemoStateKey } from '@/types/order'

/**
 * Текущее демо-состояние заявки из `?state=`.
 * Компоненты берут из него только конфиг, без ветвления по ключу.
 */
export function useOrderState() {
  const route = useRoute()
  const router = useRouter()

  const stateKey = computed<DemoStateKey>(() => {
    const raw = route.query.state
    return isDemoStateKey(raw) ? raw : DEFAULT_DEMO_STATE
  })

  const config = computed<DemoStateConfig>(() => DEMO_STATES[stateKey.value])

  function setState(key: DemoStateKey) {
    void router.replace({ query: { ...route.query, state: key } })
  }

  return { stateKey, config, setState }
}
