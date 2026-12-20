<script setup lang="ts">
import { Clock, CornerDownRight } from 'lucide-vue-next'
import ProductImage from '@/components/ProductImage.vue'
import { productImageSrc } from '@/data/catalog'
import type { PendingOffer } from '@/data/pendingOffers'
import { formatRub } from '@/lib/money'
import type { OrderItem } from '@/types/order'

defineProps<{
  item: OrderItem
  chip: string
  note: string
  eta: string
  offer: PendingOffer | null
}>()

const emit = defineEmits<{
  open: [id: number]
  openOffers: []
  resetOffer: []
}>()
</script>

<template>
  <!-- Без выбора: нейтральная янтарная строка без «0 ₽» и без ошибки.
       С выбором клиента: строка показывает выбранный вариант, но базовый итог по счёту не меняется. -->
  <tr
    class="border-t border-line align-top text-sm"
    :class="offer ? 'bg-brand-tint/40' : 'bg-warn-tint/60'"
  >
    <td class="relative px-4 py-4 text-mute tabular-nums" :class="offer ? '' : 'border-l-[3px] border-warn'">
      {{ item.id }}
    </td>
    <td class="px-4 py-4">
      <div class="flex items-start gap-3">
        <button
          type="button"
          class="size-14 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-line bg-white hover:border-brand"
          :aria-label="`Карточка товара: ${item.clientName}`"
          @click="emit('open', item.id)"
        >
          <ProductImage :src="productImageSrc(item.id)" class="size-full" />
        </button>
        <div class="min-w-0">
          <p class="text-xs uppercase tracking-wide text-mute-2">Ваш запрос</p>
          <p class="text-mute">{{ item.clientName }}</p>

          <div class="mt-2 flex items-start gap-2">
            <CornerDownRight class="mt-0.5 size-4 shrink-0 text-mute-2" aria-hidden="true" />
            <div class="min-w-0">
              <p class="text-xs uppercase tracking-wide text-mute-2">Подобрано</p>
              <template v-if="offer">
                <p class="break-words font-medium text-ink">{{ offer.productName }}</p>
                <p class="mt-0.5 text-xs text-ink-2">
                  {{ offer.supplierName }} · {{ offer.badge }} · Артикул {{ offer.sku }}
                </p>
              </template>
              <template v-else>
                <p class="font-medium text-ink">Менеджер подбирает предложение поставщика</p>
                <p class="mt-1 text-warn-text">{{ note }}</p>
              </template>

              <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <button
                  type="button"
                  class="cursor-pointer font-medium text-brand-button underline-offset-2 hover:underline"
                  @click="emit('open', item.id)"
                >
                  Карточка товара
                </button>
                <button
                  v-if="!offer"
                  type="button"
                  class="cursor-pointer rounded-full border border-brand-tint-2 bg-surface px-3 py-1 text-xs font-medium text-brand-button hover:bg-brand-tint"
                  @click="emit('openOffers')"
                >
                  Выбрать вариант поставщика (демо)
                </button>
                <template v-else>
                  <button
                    type="button"
                    class="cursor-pointer font-medium text-brand-button underline-offset-2 hover:underline"
                    @click="emit('openOffers')"
                  >
                    Изменить вариант
                  </button>
                  <button
                    type="button"
                    class="cursor-pointer font-medium text-mute underline-offset-2 hover:text-ink hover:underline"
                    @click="emit('resetOffer')"
                  >
                    Сбросить выбор
                  </button>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
    </td>
    <td class="px-4 py-4 tabular-nums">{{ item.quantity }} {{ item.unit }}</td>
    <td class="px-4 py-4 text-right tabular-nums" :class="offer ? 'text-ink' : 'text-mute'">
      <template v-if="offer">{{ formatRub(offer.unitPriceKopecks) }}</template>
      <template v-else>—<span class="sr-only"> цена уточняется</span></template>
    </td>
    <td class="px-4 py-4 text-right font-medium tabular-nums" :class="offer ? 'text-ink' : 'text-mute'">
      <template v-if="offer">{{ formatRub(offer.unitPriceKopecks * item.quantity) }}</template>
      <template v-else>—<span class="sr-only"> сумма уточняется</span></template>
    </td>
    <td class="px-4 py-4">
      <span
        class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1"
        :class="offer ? 'bg-brand-tint text-brand-button ring-brand-tint-2' : 'bg-warn-tint text-warn-text ring-warn/30'"
      >
        <Clock v-if="!offer" class="size-3.5" aria-hidden="true" />
        {{ chip }}
      </span>
      <p class="mt-2 text-xs text-mute">{{ offer ? offer.shippingEta : eta }}</p>
    </td>
  </tr>
</template>
