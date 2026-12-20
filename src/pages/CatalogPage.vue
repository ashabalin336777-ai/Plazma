<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search } from 'lucide-vue-next'
import ProductIllustration from '@/components/ProductIllustration.vue'
import ProductDialog from '@/components/ProductDialog.vue'
import { CATALOG_CATEGORIES, catalogProducts, getProductView, type CatalogCategory } from '@/data/catalog'
import { DEFAULT_DEMO_STATE, DEMO_STATES } from '@/data/states'
import { formatRub } from '@/lib/money'

type Filter = 'all' | CatalogCategory

const query = ref('')
const category = ref<Filter>('all')
const selectedId = ref<number | null>(null)

const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Все' },
  ...CATALOG_CATEGORIES.map((c) => ({ key: c, label: c })),
]

const pendingEta = DEMO_STATES[DEFAULT_DEMO_STATE].pendingEta

const cards = computed(() => {
  const q = query.value.trim().toLowerCase()
  return catalogProducts
    .filter((p) => category.value === 'all' || p.category === category.value)
    .filter((p) => {
      if (!q) return true
      return p.title.toLowerCase().includes(q) || (p.sku ?? '').toLowerCase().includes(q)
    })
    .map((p) => getProductView(p.id))
    .filter((v): v is NonNullable<typeof v> => v !== null)
})

const selectedView = computed(() => (selectedId.value === null ? null : getProductView(selectedId.value)))
</script>

<template>
  <div class="flex flex-col gap-5">
    <div>
      <h1 class="text-2xl font-semibold text-ink">Каталог</h1>
      <p class="mt-1 text-sm text-ink-2">Товары из заявки №853933: цены и сроки — из учебных данных.</p>
    </div>

    <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <label class="relative block w-full sm:max-w-sm">
        <span class="sr-only">Поиск по названию или артикулу</span>
        <Search class="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mute-2" aria-hidden="true" />
        <input
          v-model="query"
          type="search"
          placeholder="Название или артикул"
          class="h-11 w-full rounded-full border border-line bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-mute-2 focus:border-brand focus:outline-none"
        />
      </label>

      <div role="radiogroup" aria-label="Категория" class="flex flex-wrap gap-2">
        <button
          v-for="filter in filters"
          :key="filter.key"
          type="button"
          role="radio"
          :aria-checked="category === filter.key"
          class="h-9 rounded-full px-3.5 text-sm font-medium transition-colors"
          :class="
            category === filter.key
              ? 'bg-brand-button text-white'
              : 'border border-line bg-surface text-ink-2 hover:bg-surface-soft'
          "
          @click="category = filter.key"
        >
          {{ filter.label }}
        </button>
      </div>
    </div>

    <p v-if="cards.length === 0" class="rounded-block border border-line bg-surface p-6 text-center text-ink-2">
      Ничего не найдено. Попробуйте другой запрос или категорию.
    </p>

    <ul v-else class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <li v-for="view in cards" :key="view.product.id">
        <button
          type="button"
          class="flex h-full w-full flex-col overflow-hidden rounded-block border border-line bg-surface text-left shadow-sm transition-shadow hover:shadow-md"
          :class="view.pending ? 'bg-warn-tint/40' : ''"
          @click="selectedId = view.product.id"
        >
          <div class="h-40 bg-surface-alt p-4">
            <ProductIllustration :kind="view.product.illustration" :label="`Схема: ${view.product.title}`" />
          </div>
          <div class="flex flex-1 flex-col gap-2 p-4">
            <div class="flex flex-wrap items-center gap-2">
              <span class="rounded-full bg-surface-soft px-2.5 py-0.5 text-xs text-ink-2">{{ view.product.category }}</span>
              <span class="text-xs text-mute">{{ view.product.sku ?? 'Артикул уточняется' }}</span>
            </div>
            <p class="break-words font-medium leading-snug text-ink">{{ view.product.title }}</p>
            <div class="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
              <span v-if="view.priceKopecks !== null" class="font-semibold tabular-nums text-ink">
                {{ formatRub(view.priceKopecks) }}
                <span class="text-sm font-normal text-mute">/ {{ view.item.unit }}</span>
              </span>
              <span v-else class="rounded-full bg-warn-tint px-2.5 py-0.5 text-xs font-medium text-warn-text">
                Под заказ · цена уточняется
              </span>
              <span v-if="view.eta" class="text-xs text-ink-2">{{ view.eta }}</span>
            </div>
          </div>
        </button>
      </li>
    </ul>

    <ProductDialog
      v-if="selectedView"
      :view="selectedView"
      :pending-eta="pendingEta"
      @close="selectedId = null"
    />
  </div>
</template>
