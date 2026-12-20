<script setup lang="ts">
import { ref } from 'vue'
import { Check, X } from 'lucide-vue-next'
import { useDialog } from '@/composables/useDialog'
import { formatRub } from '@/lib/money'
import type { PendingOffer } from '@/data/pendingOffers'

const props = defineProps<{
  offers: readonly PendingOffer[]
  quantity: number
  unit: string
  selectedId: string | null
}>()
const emit = defineEmits<{ close: []; select: [id: PendingOffer['id']] }>()

const closeButton = ref<HTMLButtonElement | null>(null)
useDialog(
  () => emit('close'),
  () => closeButton.value,
)

function sumFor(unitPriceKopecks: number): number {
  return unitPriceKopecks * props.quantity
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
    <div class="absolute inset-0 bg-ink/40" aria-hidden="true" @click="emit('close')" />

    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="offer-dialog-title"
      class="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-y-auto rounded-t-block bg-surface p-5 shadow-lg sm:rounded-block sm:p-6"
    >
      <div class="flex items-start justify-between gap-3">
        <div>
          <h2 id="offer-dialog-title" class="text-xl font-semibold text-ink">Варианты поставщика для позиции 10</h2>
          <p class="mt-1 text-sm text-ink-2">Тройник DN160/110 45°, {{ quantity }} {{ unit }}</p>
          <p class="mt-2 text-sm font-medium text-ink">
            Менеджер подобрал 3 варианта по позиции 10 — выберите подходящий для включения в счёт (демо)
          </p>
        </div>
        <button
          ref="closeButton"
          type="button"
          class="grid size-11 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-surface-soft"
          aria-label="Закрыть сравнение вариантов"
          @click="emit('close')"
        >
          <X class="size-5" />
        </button>
      </div>

      <p class="mt-4 rounded-block border border-warn/30 bg-warn-tint px-4 py-2.5 text-sm font-medium text-warn-text">
        Демо-варианты для прототипа. Поставщики, артикулы и цены вымышленные.
      </p>

      <ul class="mt-5 grid gap-4 md:grid-cols-3">
        <li
          v-for="offer in offers"
          :key="offer.id"
          class="flex flex-col rounded-block border p-4"
          :class="selectedId === offer.id ? 'border-brand bg-brand-tint/50' : 'border-line bg-surface'"
        >
          <span class="w-fit rounded-full bg-surface-soft px-2.5 py-1 text-xs font-medium text-ink-2">
            {{ offer.badge }}
          </span>

          <p class="mt-3 text-sm text-mute">Поставщик</p>
          <p class="font-semibold text-ink">{{ offer.supplierName }}</p>

          <p class="mt-3 text-sm text-mute">Товар</p>
          <p class="break-words font-medium leading-snug text-ink">{{ offer.productName }}</p>
          <p class="mt-1 text-xs text-ink-2">Артикул {{ offer.sku }}</p>

          <dl class="mt-4 flex flex-col gap-2 border-t border-line pt-3 text-sm">
            <div class="flex justify-between gap-2">
              <dt class="text-mute">Цена за шт.</dt>
              <dd class="font-medium tabular-nums text-ink">{{ formatRub(offer.unitPriceKopecks) }}</dd>
            </div>
            <div class="flex justify-between gap-2">
              <dt class="text-mute">Сумма за {{ quantity }} {{ unit }}</dt>
              <dd class="font-semibold tabular-nums text-ink">{{ formatRub(sumFor(offer.unitPriceKopecks)) }}</dd>
            </div>
            <div class="flex justify-between gap-2">
              <dt class="text-mute">Срок отгрузки</dt>
              <dd class="text-right text-ink">{{ offer.shippingEta }}</dd>
            </div>
          </dl>

          <p class="mt-3 text-sm text-ink-2">{{ offer.comment }}</p>

          <button
            type="button"
            class="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-medium"
            :class="
              selectedId === offer.id
                ? 'cursor-default bg-ok-tint text-ok-text'
                : 'bg-brand-button text-white hover:bg-brand-hover active:bg-brand-press'
            "
            :disabled="selectedId === offer.id"
            @click="emit('select', offer.id)"
          >
            <Check v-if="selectedId === offer.id" class="size-4" aria-hidden="true" />
            {{ selectedId === offer.id ? 'Выбрано в заявке' : 'Добавить в заявку' }}
          </button>
        </li>
      </ul>

      <p class="mt-5 text-xs text-mute">
        Выбор меняет строку позиции 10 и расчёт с учётом позиции 10. Базовый итог по счёту DEMO-853933 не меняется.
      </p>
    </section>
  </div>
</template>
