<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { X } from 'lucide-vue-next'
import ProductIllustration from '@/components/ProductIllustration.vue'
import { formatRub } from '@/lib/money'
import type { ProductView } from '@/data/catalog'

defineProps<{ view: ProductView; pendingEta: string }>()
const emit = defineEmits<{ close: [] }>()

const closeButton = ref<HTMLButtonElement | null>(null)
let previousOverflow = ''

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') emit('close')
}

onMounted(() => {
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', onKeydown)
  closeButton.value?.focus()
})

onBeforeUnmount(() => {
  document.body.style.overflow = previousOverflow
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
    <div class="absolute inset-0 bg-ink/40" aria-hidden="true" @click="emit('close')" />

    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-dialog-title"
      class="relative flex max-h-[92dvh] w-full max-w-lg flex-col overflow-y-auto rounded-t-block bg-surface p-5 shadow-lg sm:rounded-block sm:p-6"
    >
      <div class="flex items-start justify-between gap-3">
        <span class="rounded-full bg-surface-soft px-2.5 py-1 text-xs font-medium text-ink-2">
          {{ view.product.category }}
        </span>
        <button
          ref="closeButton"
          type="button"
          class="grid size-11 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-surface-soft"
          aria-label="Закрыть карточку товара"
          @click="emit('close')"
        >
          <X class="size-5" />
        </button>
      </div>

      <div class="mt-3 h-44 rounded-block bg-surface-alt p-4">
        <ProductIllustration :kind="view.product.illustration" :label="`Схема: ${view.product.title}`" />
      </div>

      <h2 id="product-dialog-title" class="mt-5 text-xl font-semibold leading-snug text-ink">
        {{ view.product.title }}
      </h2>

      <p class="mt-1 text-sm text-ink-2">
        Артикул: <span class="font-medium text-ink">{{ view.product.sku ?? 'уточняется' }}</span>
      </p>

      <div class="mt-4 rounded-block border border-line p-4">
        <p class="text-sm text-mute">Цена за единицу</p>
        <p v-if="view.priceKopecks !== null" class="mt-0.5 text-2xl font-semibold tabular-nums text-ink">
          {{ formatRub(view.priceKopecks) }}
          <span class="text-sm font-normal text-mute">/ {{ view.item.unit }}</span>
        </p>
        <span
          v-else
          class="mt-1 inline-flex rounded-full bg-warn-tint px-3 py-1 text-sm font-medium text-warn-text"
        >
          Под заказ · цена уточняется
        </span>
        <p class="mt-3 text-sm text-ink-2">
          Срок отгрузки:
          <span class="font-medium text-ink">{{ view.eta ?? pendingEta }}</span>
        </p>
        <p class="mt-1 text-sm text-ink-2">
          В вашей заявке: <span class="font-medium text-ink">{{ view.item.quantity }} {{ view.item.unit }}</span>
          · «{{ view.item.clientName }}»
        </p>
      </div>

      <p class="mt-4 text-sm text-ink-2">{{ view.product.description }}</p>

      <dl class="mt-4 divide-y divide-line rounded-block border border-line text-sm">
        <div v-for="spec in view.product.specs" :key="spec.label" class="flex justify-between gap-4 px-4 py-2.5">
          <dt class="text-mute">{{ spec.label }}</dt>
          <dd class="text-right font-medium text-ink">{{ spec.value }}</dd>
        </div>
      </dl>

      <p class="mt-4 text-xs text-mute">
        Схема для ознакомления, не в масштабе. Характеристики учебные.
      </p>
    </section>
  </div>
</template>
