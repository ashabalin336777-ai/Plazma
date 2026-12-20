<script setup lang="ts">
import { CornerDownRight } from 'lucide-vue-next'
import PendingItemRow from '@/components/PendingItemRow.vue'
import { formatRub, formatRubOrDash } from '@/lib/money'
import type { OrderItem } from '@/types/order'

defineProps<{
  items: OrderItem[]
  pendingChip: string
  pendingNote: string
  pendingEta: string
  totalLabel: string
  totalKopecks: number
}>()

const emit = defineEmits<{ open: [id: number] }>()
</script>

<template>
  <div class="hidden overflow-hidden rounded-block border border-line bg-surface shadow-sm lg:block">
    <table class="w-full table-fixed border-collapse text-left">
      <caption class="sr-only">Позиции заявки: что заказано и что предложено поставщиком</caption>
      <colgroup>
        <col class="w-14" />
        <col />
        <col class="w-28" />
        <col class="w-32" />
        <col class="w-36" />
        <col class="w-52" />
      </colgroup>
      <thead class="bg-surface-alt text-xs uppercase tracking-wide text-mute">
        <tr>
          <th scope="col" class="px-4 py-3 font-medium">№</th>
          <th scope="col" class="px-4 py-3 font-medium">Вы заказали → предложение поставщика</th>
          <th scope="col" class="px-4 py-3 font-medium">Кол-во</th>
          <th scope="col" class="px-4 py-3 text-right font-medium">Цена за ед.</th>
          <th scope="col" class="px-4 py-3 text-right font-medium">Сумма</th>
          <th scope="col" class="px-4 py-3 font-medium">Срок отгрузки</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="item in items" :key="item.id">
          <PendingItemRow
            v-if="item.status === 'pending'"
            :item="item"
            :chip="pendingChip"
            :note="pendingNote"
            :eta="pendingEta"
            @open="emit('open', $event)"
          />
          <tr v-else class="border-t border-line align-top text-sm">
            <td class="px-4 py-4 text-mute tabular-nums">{{ item.id }}</td>
            <td class="px-4 py-4">
              <p class="text-mute">
                <span class="mr-1 text-xs uppercase tracking-wide text-mute-2">Вы заказали</span>
                {{ item.clientName }}
              </p>
              <div class="mt-2 flex items-start gap-2">
                <CornerDownRight class="mt-1 size-4 shrink-0 text-mute-2" aria-hidden="true" />
                <div class="min-w-0">
                  <button
                    type="button"
                    class="cursor-pointer break-words text-left text-base font-medium text-ink underline-offset-2 hover:text-brand hover:underline"
                    @click="emit('open', item.id)"
                  >
                    {{ item.supplierName }}
                  </button>
                  <span class="mt-1 block">
                    <span class="inline-flex rounded-full bg-surface-soft px-2 py-0.5 text-xs text-ink-2">
                      Артикул {{ item.supplierSku }}
                    </span>
                  </span>
                </div>
              </div>
            </td>
            <td class="px-4 py-4 tabular-nums">{{ item.quantity }} {{ item.unit }}</td>
            <td class="px-4 py-4 text-right tabular-nums">{{ formatRubOrDash(item.unitPriceKopecks) }}</td>
            <td class="px-4 py-4 text-right font-medium tabular-nums text-ink">{{ formatRubOrDash(item.lineTotalKopecks) }}</td>
            <td class="px-4 py-4">
              <span
                v-if="item.shippingEta"
                class="inline-flex rounded-full bg-brand-tint px-2.5 py-1 text-xs font-medium text-brand-button"
              >
                {{ item.shippingEta }}
              </span>
            </td>
          </tr>
        </template>
      </tbody>
      <tfoot>
        <tr class="border-t-2 border-line bg-surface-alt">
          <th scope="row" colspan="4" class="px-4 py-4 text-left text-sm font-medium text-ink-2">
            {{ totalLabel }}
          </th>
          <td class="px-4 py-4 text-right text-lg font-semibold tabular-nums text-ink">
            {{ formatRub(totalKopecks) }}
          </td>
          <td class="px-4 py-4" />
        </tr>
      </tfoot>
    </table>
  </div>
</template>
