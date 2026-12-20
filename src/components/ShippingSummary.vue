<script setup lang="ts">
import { Truck } from 'lucide-vue-next'
import type { ShippingGroup } from '@/lib/pricing'

defineProps<{ groups: ShippingGroup[] }>()

const UNKNOWN_LABEL = 'срок уточняется (ожидает подбора)'
</script>

<template>
  <div class="flex flex-col gap-2 rounded-block border border-line bg-surface px-4 py-3 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
    <p class="flex items-center gap-2 font-medium text-ink">
      <Truck class="size-4 text-brand-button" aria-hidden="true" />
      Сроки отгрузки
    </p>
    <ul class="flex flex-wrap gap-2">
      <li
        v-for="group in groups"
        :key="group.eta ?? 'unknown'"
        class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
        :class="group.eta === null ? 'bg-warn-tint text-warn-text' : 'bg-brand-tint text-brand-button'"
      >
        <span class="font-semibold tabular-nums">{{ group.count }} поз.</span>
        <span>· {{ group.eta ?? UNKNOWN_LABEL }}</span>
      </li>
    </ul>
    <p class="text-xs text-mute sm:ml-auto">Отгрузка возможна в 2 этапа или единой партией после комплектации.</p>
  </div>
</template>
