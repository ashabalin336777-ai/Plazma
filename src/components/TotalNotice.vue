<script setup lang="ts">
import { Info } from 'lucide-vue-next'
import { formatRub } from '@/lib/money'

defineProps<{
  text: string
  /** Демо-расчёт с выбранным вариантом позиции 10; null — вариант не выбран */
  demo: { totalKopecks: number; note: string } | null
}>()
</script>

<template>
  <aside class="flex flex-col gap-3 rounded-block border border-brand-tint-2 bg-brand-tint p-4 text-sm text-ink-2" aria-label="Пояснение к итогу">
    <div class="flex gap-3">
      <Info class="mt-0.5 size-4 shrink-0 text-brand-button" aria-hidden="true" />
      <p>{{ text }}</p>
    </div>

    <div v-if="demo" class="rounded-block bg-surface p-3">
      <p class="font-medium text-ink">
        Расчёт с учётом позиции 10 (демо):
        <span class="tabular-nums text-brand-button">{{ formatRub(demo.totalKopecks) }}</span>
      </p>
      <p class="mt-1 text-xs text-mute">{{ demo.note }}</p>
    </div>
  </aside>
</template>
