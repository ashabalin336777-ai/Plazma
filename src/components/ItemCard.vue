<script setup lang="ts">
import { computed } from 'vue'
import { Clock, CornerDownRight } from 'lucide-vue-next'
import ProductImage from '@/components/ProductImage.vue'
import { productImageSrc } from '@/data/catalog'
import type { PendingOffer } from '@/data/pendingOffers'
import { formatRub, formatRubOrDash } from '@/lib/money'
import type { OrderItem } from '@/types/order'

const props = defineProps<{
  item: OrderItem
  pendingChip: string
  pendingNote: string
  pendingEta: string
  offer: PendingOffer | null
}>()

const emit = defineEmits<{
  open: [id: number]
  openOffers: []
  resetOffer: []
}>()

const pending = computed(() => props.item.status === 'pending')
const selected = computed(() => pending.value && props.offer !== null)
</script>

<template>
  <article
    class="rounded-block border p-4 shadow-sm"
    :class="
      selected ? 'border-brand-tint-2 bg-surface' : pending ? 'border-warn/30 bg-warn-tint' : 'border-line bg-surface'
    "
  >
    <div class="flex items-center justify-between gap-2">
      <span class="whitespace-nowrap text-sm tabular-nums text-mute">Позиция {{ item.id }}</span>
      <span
        v-if="pending && !selected"
        class="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-warn-text ring-1 ring-warn/30"
      >
        <Clock class="size-3.5" aria-hidden="true" />
        {{ pendingChip }}
      </span>
      <span
        v-else-if="selected"
        class="rounded-full bg-brand-tint px-2.5 py-1 text-xs font-medium text-brand-button"
      >
        Выбрано клиентом (демо)
      </span>
      <span
        v-else-if="item.shippingEta"
        class="rounded-full bg-brand-tint px-2.5 py-1 text-xs font-medium text-brand-button"
      >
        {{ item.shippingEta }}
      </span>
    </div>

    <div class="mt-3 flex items-start gap-3">
      <button
        type="button"
        class="size-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-line bg-white"
        :aria-label="`Карточка товара: ${item.clientName}`"
        @click="emit('open', item.id)"
      >
        <ProductImage :src="productImageSrc(item.id)" class="size-full" />
      </button>
      <div class="min-w-0">
        <p class="text-xs uppercase tracking-wide text-mute-2">Ваш запрос</p>
        <p class="text-sm text-mute">{{ item.clientName }}</p>
      </div>
    </div>

    <div class="mt-3 flex items-start gap-2">
      <CornerDownRight class="mt-0.5 size-4 shrink-0 text-mute-2" aria-hidden="true" />
      <div class="min-w-0">
        <p class="text-xs uppercase tracking-wide text-mute-2">Подобрано</p>
        <template v-if="pending && !selected">
          <p class="font-medium text-ink">Менеджер подбирает предложение поставщика</p>
          <p class="mt-1 text-sm text-warn-text">{{ pendingNote }}</p>
          <p class="mt-1 text-xs text-mute">{{ pendingEta }}</p>
          <button
            type="button"
            class="mt-3 inline-flex h-9 cursor-pointer items-center rounded-full border border-brand-tint-2 bg-surface px-3 text-xs font-medium text-brand-button hover:bg-brand-tint"
            @click="emit('openOffers')"
          >
            Выбрать вариант поставщика (демо)
          </button>
        </template>
        <template v-else-if="selected && offer">
          <p class="break-words font-medium text-ink">{{ offer.productName }}</p>
          <p class="mt-0.5 text-xs text-ink-2">
            {{ offer.supplierName }} · {{ offer.badge }} · Артикул {{ offer.sku }}
          </p>
          <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <button type="button" class="font-medium text-brand-button underline-offset-2 hover:underline" @click="emit('openOffers')">
              Изменить вариант
            </button>
            <button type="button" class="font-medium text-mute underline-offset-2 hover:text-ink hover:underline" @click="emit('resetOffer')">
              Сбросить выбор
            </button>
          </div>
        </template>
        <template v-else>
          <button
            type="button"
            class="cursor-pointer break-words text-left font-medium text-ink underline-offset-2 hover:text-brand hover:underline"
            @click="emit('open', item.id)"
          >
            {{ item.supplierName }}
          </button>
          <span class="mt-1 block text-xs text-ink-2">Артикул {{ item.supplierSku }}</span>
        </template>
      </div>
    </div>

    <dl class="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-sm">
      <div>
        <dt class="text-xs text-mute">Кол-во</dt>
        <dd class="tabular-nums text-ink">{{ item.quantity }} {{ item.unit }}</dd>
      </div>
      <div>
        <dt class="text-xs text-mute">Цена</dt>
        <dd class="tabular-nums text-ink">
          {{ selected && offer ? formatRub(offer.unitPriceKopecks) : formatRubOrDash(item.unitPriceKopecks) }}
        </dd>
      </div>
      <div class="text-right">
        <dt class="text-xs text-mute">Сумма</dt>
        <dd class="font-semibold tabular-nums text-ink">
          {{ selected && offer ? formatRub(offer.unitPriceKopecks * item.quantity) : formatRubOrDash(item.lineTotalKopecks) }}
        </dd>
      </div>
    </dl>
  </article>
</template>
