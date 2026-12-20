<script setup lang="ts">
import { Download } from 'lucide-vue-next'
import StatusPill from '@/components/StatusPill.vue'
import { formatRub } from '@/lib/money'
import type { Tone } from '@/data/states'
import type { Invoice, Payer } from '@/types/order'

defineProps<{
  orderNumber: string
  payer: Payer
  invoice: Invoice
  processingLabel: string
  processingTone: Tone
  paymentLabel: string
  paymentTone: Tone
  totalKopecks: number
  totalTitle: string
  totalNote: string
  /** Расчёт с учётом выбранного демо-варианта позиции 10; null — вариант не выбран */
  offerTotalKopecks: number | null
}>()
</script>

<template>
  <section class="rounded-block border border-line bg-surface p-5 shadow-sm lg:p-6" aria-labelledby="order-title">
    <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
      <div class="min-w-0">
        <h1 id="order-title" class="text-2xl font-semibold text-ink lg:text-[30px] lg:leading-tight">
          Заявка №{{ orderNumber }}
        </h1>
        <p class="mt-1 text-sm text-ink-2">
          Плательщик: <span class="font-medium text-ink">{{ payer.name }}</span>
        </p>

        <div class="mt-4 flex flex-wrap gap-2">
          <StatusPill :tone="processingTone" prefix="Обработка:">{{ processingLabel }}</StatusPill>
          <StatusPill :tone="paymentTone" prefix="Оплата:">{{ paymentLabel }}</StatusPill>
        </div>
      </div>

      <div class="flex flex-col gap-4 lg:items-end lg:text-right">
        <div>
          <p class="text-sm text-mute">{{ totalTitle }}</p>
          <p class="text-[32px] font-semibold leading-tight text-ink tabular-nums">{{ formatRub(totalKopecks) }}</p>
          <p class="text-sm text-mute">{{ totalNote }}</p>
          <p v-if="offerTotalKopecks !== null" class="mt-2 text-sm text-ink-2">
            Расчёт с учётом позиции 10 (демо):
            <span class="font-semibold tabular-nums text-brand-button">{{ formatRub(offerTotalKopecks) }}</span>
          </p>
        </div>

        <div class="flex flex-col gap-2 sm:flex-row sm:items-center lg:flex-col lg:items-end">
          <a
            :href="invoice.url"
            :download="invoice.filename"
            class="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand-button px-5 font-medium text-white shadow-brand hover:bg-brand-hover active:bg-brand-press"
          >
            <Download class="size-4" aria-hidden="true" />
            Скачать счёт PDF
          </a>
          <p class="text-xs text-mute">
            Счёт <span class="font-medium text-ink-2">{{ invoice.number }}</span> · учебный счёт, не для реальных платежей
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
