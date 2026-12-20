<script setup lang="ts">
import { Clock, CornerDownRight } from 'lucide-vue-next'
import type { OrderItem } from '@/types/order'

defineProps<{
  item: OrderItem
  chip: string
  note: string
  eta: string
}>()

const emit = defineEmits<{ open: [id: number] }>()
</script>

<template>
  <!-- Позиция без предложения: не «0 ₽» и не ошибка, а нейтральная янтарная строка -->
  <tr class="border-t border-line bg-warn-tint/60 align-top text-sm">
    <td class="relative border-l-[3px] border-warn px-4 py-4 text-mute tabular-nums">{{ item.id }}</td>
    <td class="px-4 py-4">
      <p class="text-mute">
        <span class="mr-1 text-xs uppercase tracking-wide text-mute-2">Вы заказали</span>
        {{ item.clientName }}
      </p>
      <div class="mt-2 flex items-start gap-2">
        <CornerDownRight class="mt-1 size-4 shrink-0 text-mute-2" aria-hidden="true" />
        <div class="min-w-0">
          <p class="font-medium text-ink">Предложение пока не подобрано</p>
          <p class="mt-1 text-warn-text">{{ note }}</p>
          <button
            type="button"
            class="mt-1.5 cursor-pointer text-left text-sm font-medium text-brand-button underline-offset-2 hover:underline"
            @click="emit('open', item.id)"
          >
            Карточка товара
          </button>
        </div>
      </div>
    </td>
    <td class="px-4 py-4 tabular-nums">{{ item.quantity }} {{ item.unit }}</td>
    <td class="px-4 py-4 text-right text-mute">—<span class="sr-only"> цена уточняется</span></td>
    <td class="px-4 py-4 text-right text-mute">—<span class="sr-only"> сумма уточняется</span></td>
    <td class="px-4 py-4">
      <span class="inline-flex items-center gap-1.5 rounded-full bg-warn-tint px-2.5 py-1 text-xs font-medium text-warn-text ring-1 ring-warn/30">
        <Clock class="size-3.5" aria-hidden="true" />
        {{ chip }}
      </span>
      <p class="mt-2 text-xs text-mute">{{ eta }}</p>
    </td>
  </tr>
</template>
