<script setup lang="ts">
import { computed } from 'vue'
import { Clock, CornerDownRight } from 'lucide-vue-next'
import { formatRubOrDash } from '@/lib/money'
import type { OrderItem } from '@/types/order'

const props = defineProps<{
  item: OrderItem
  pendingChip: string
  pendingNote: string
  pendingEta: string
}>()

const emit = defineEmits<{ open: [id: number] }>()

const pending = computed(() => props.item.status === 'pending')
</script>

<template>
  <article
    class="rounded-block border p-4 shadow-sm"
    :class="pending ? 'border-warn/30 bg-warn-tint' : 'border-line bg-surface'"
  >
    <div class="flex items-center justify-between gap-2">
      <span class="text-sm tabular-nums text-mute">Позиция {{ item.id }}</span>
      <span
        v-if="pending"
        class="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-warn-text ring-1 ring-warn/30"
      >
        <Clock class="size-3.5" aria-hidden="true" />
        {{ pendingChip }}
      </span>
      <span
        v-else-if="item.shippingEta"
        class="rounded-full bg-brand-tint px-2.5 py-1 text-xs font-medium text-brand-button"
      >
        {{ item.shippingEta }}
      </span>
    </div>

    <p class="mt-3 text-sm text-mute">
      <span class="text-xs uppercase tracking-wide text-mute-2">Вы заказали</span><br />
      {{ item.clientName }}
    </p>

    <div class="mt-3 flex items-start gap-2">
      <CornerDownRight class="mt-1 size-4 shrink-0 text-mute-2" aria-hidden="true" />
      <div class="min-w-0">
        <template v-if="pending">
          <p class="font-medium text-ink">Предложение пока не подобрано</p>
          <p class="mt-1 text-sm text-warn-text">{{ pendingNote }}</p>
          <p class="mt-1 text-xs text-mute">{{ pendingEta }}</p>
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
        <dd class="tabular-nums text-ink">{{ formatRubOrDash(item.unitPriceKopecks) }}</dd>
      </div>
      <div class="text-right">
        <dt class="text-xs text-mute">Сумма</dt>
        <dd class="font-semibold tabular-nums text-ink">
          {{ formatRubOrDash(item.lineTotalKopecks) }}
        </dd>
      </div>
    </dl>
  </article>
</template>
