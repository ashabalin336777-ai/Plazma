<script setup lang="ts">
import InvoiceActions from '@/components/InvoiceActions.vue'
import { order } from '@/data/order'
import type { PendingOffer } from '@/data/pendingOffers'
import { formatRub } from '@/lib/money'

defineProps<{ totalKopecks: number; caption: string; offer: PendingOffer | null }>()
</script>

<template>
  <!-- Закреплённая панель для телефона: сумма и скачивание счёта всегда под рукой -->
  <div
    class="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 pt-3 shadow-lg backdrop-blur lg:hidden pb-[calc(env(safe-area-inset-bottom)+12px)]"
  >
    <div class="mx-auto flex max-w-xl" :class="offer ? 'flex-col gap-2' : 'items-center gap-3'">
      <div class="flex items-end justify-between gap-3">
        <div class="min-w-0">
          <p class="whitespace-nowrap text-xs text-mute">{{ caption }}</p>
          <p class="text-lg font-semibold tabular-nums text-ink">{{ formatRub(totalKopecks) }}</p>
        </div>
        <a
          v-if="offer"
          :href="order.invoice.url"
          :download="order.invoice.filename"
          class="pb-1 text-xs font-medium text-brand-button underline-offset-2 hover:underline"
        >
          Исходный счёт (9 поз.)
        </a>
      </div>
      <div :class="offer ? 'w-full' : 'ml-auto'">
        <InvoiceActions :offer="offer" compact :block="offer !== null" :show-original-link="false" />
      </div>
    </div>
  </div>
</template>
