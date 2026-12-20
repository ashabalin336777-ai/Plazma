<script setup lang="ts">
import { Download } from 'lucide-vue-next'
import { formatRub } from '@/lib/money'
import type { Invoice } from '@/types/order'

defineProps<{ totalKopecks: number; caption: string; invoice: Invoice }>()
</script>

<template>
  <!-- Закреплённая панель для телефона: сумма и скачивание счёта всегда под рукой -->
  <div
    class="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-4 pt-3 shadow-lg backdrop-blur lg:hidden pb-[calc(env(safe-area-inset-bottom)+12px)]"
  >
    <div class="mx-auto flex max-w-xl items-center gap-3">
      <div class="min-w-0">
        <p class="whitespace-nowrap text-xs text-mute">{{ caption }}</p>
        <p class="text-lg font-semibold tabular-nums text-ink">{{ formatRub(totalKopecks) }}</p>
      </div>
      <a
        :href="invoice.url"
        :download="invoice.filename"
        class="ml-auto inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-button px-4 text-sm font-medium text-white shadow-brand active:bg-brand-press"
      >
        <Download class="size-4" aria-hidden="true" />
        Скачать счёт PDF
      </a>
    </div>
  </div>
</template>
