<script setup lang="ts">
import { Info } from 'lucide-vue-next'

defineProps<{ text: string }>()
</script>

<template>
  <aside class="flex gap-3 rounded-block border border-brand-tint-2 bg-brand-tint p-4 text-sm text-ink-2" aria-label="Пояснение к итогу">
    <Info class="mt-0.5 size-4 shrink-0 text-brand-button" aria-hidden="true" />
    <p>{{ text }}</p>
  </aside>
</template>
