<script setup lang="ts">
import { computed } from 'vue'
import { FileText, Lock } from 'lucide-vue-next'
import InvoiceActions from '@/components/InvoiceActions.vue'
import { order } from '@/data/order'
import { usePendingSelection } from '@/composables/usePendingSelection'
import { formatRub } from '@/lib/money'
import { buildOfferPricing } from '@/lib/pricing'

const { selectedOffer } = usePendingSelection()

const pricing = computed(() => buildOfferPricing(order.items, selectedOffer.value))
</script>

<template>
  <div class="flex flex-col gap-5">
    <div>
      <h1 class="text-2xl font-semibold text-ink">Документы и счета</h1>
      <p class="mt-1 text-sm text-ink-2">Учебные документы заявки №{{ order.number }}.</p>
    </div>

    <section class="flex flex-col gap-4 rounded-block border border-line bg-surface p-5 shadow-sm sm:flex-row sm:items-start sm:justify-between">
      <div class="flex min-w-0 items-start gap-3">
        <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-button" aria-hidden="true">
          <FileText class="size-5" />
        </span>
        <div class="min-w-0">
          <p class="font-semibold text-ink">Счёт {{ order.invoice.number }}</p>
          <p v-if="selectedOffer === null" class="text-sm text-ink-2">
            {{ formatRub(pricing.baseKopecks) }} · 9 позиций · PDF
          </p>
          <p v-else class="text-sm text-ink-2">
            Обновлённый счёт: {{ formatRub(pricing.withOfferKopecks ?? pricing.baseKopecks) }} · 10 позиций · PDF
          </p>
          <p class="mt-1 text-xs text-warn-text">Учебный счёт. Не предназначен для оплаты.</p>
        </div>
      </div>
      <InvoiceActions :offer="selectedOffer" />
    </section>

    <section class="flex items-start gap-3 rounded-block border border-dashed border-line-strong bg-surface-alt p-5">
      <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-soft text-mute" aria-hidden="true">
        <Lock class="size-5" />
      </span>
      <div>
        <p class="font-semibold text-ink-2">Закрывающие документы</p>
        <p class="text-sm text-mute">Появятся после выполнения заказа. В прототипе недоступны.</p>
      </div>
    </section>
  </div>
</template>
