<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ChevronRight } from 'lucide-vue-next'
import StatusPill from '@/components/StatusPill.vue'
import { order } from '@/data/order'
import { PAYMENT_LABELS } from '@/data/states'
import { formatRub, sumMatched } from '@/lib/money'

const total = sumMatched(order.items)
</script>

<template>
  <div class="flex flex-col gap-4">
    <div>
      <h1 class="text-2xl font-semibold text-ink">Заявки</h1>
      <p class="mt-1 text-sm text-ink-2">В прототипе одна учебная заявка.</p>
    </div>

    <RouterLink
      :to="`/orders/${order.number}`"
      class="group flex flex-col gap-3 rounded-block border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="min-w-0">
        <p class="text-lg font-semibold text-ink group-hover:text-brand-button">Заявка №{{ order.number }}</p>
        <p class="text-sm text-ink-2">{{ order.payer.name }}</p>
        <div class="mt-3 flex flex-wrap gap-2">
          <StatusPill tone="brand" prefix="Обработка:">
            Подобрано {{ order.processedCount }} из {{ order.totalCount }}
          </StatusPill>
          <StatusPill tone="neutral" prefix="Оплата:">{{ PAYMENT_LABELS[order.paymentStatus] }}</StatusPill>
        </div>
      </div>
      <div class="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <div class="sm:text-right">
          <p class="text-xs text-mute">Предварительный итог</p>
          <p class="text-xl font-semibold tabular-nums text-ink">{{ formatRub(total) }}</p>
        </div>
        <ChevronRight class="size-5 text-mute-2 group-hover:text-brand" aria-hidden="true" />
      </div>
    </RouterLink>
  </div>
</template>
