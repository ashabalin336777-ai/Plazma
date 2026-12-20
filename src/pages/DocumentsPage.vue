<script setup lang="ts">
import { Download, FileText, Lock } from 'lucide-vue-next'
import { order } from '@/data/order'
import { formatRub, sumMatched } from '@/lib/money'

const total = sumMatched(order.items)
</script>

<template>
  <div class="flex flex-col gap-5">
    <div>
      <h1 class="text-2xl font-semibold text-ink">Документы и счета</h1>
      <p class="mt-1 text-sm text-ink-2">Учебные документы заявки №{{ order.number }}.</p>
    </div>

    <section class="flex flex-col gap-4 rounded-block border border-line bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div class="flex min-w-0 items-start gap-3">
        <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-button" aria-hidden="true">
          <FileText class="size-5" />
        </span>
        <div class="min-w-0">
          <p class="font-semibold text-ink">Счёт {{ order.invoice.number }}</p>
          <p class="text-sm text-ink-2">{{ formatRub(total) }} · 9 позиций · PDF</p>
          <p class="mt-1 text-xs text-warn-text">Учебный счёт. Не предназначен для оплаты.</p>
        </div>
      </div>
      <a
        :href="order.invoice.url"
        :download="order.invoice.filename"
        class="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand-button px-5 font-medium text-white shadow-brand hover:bg-brand-hover active:bg-brand-press"
      >
        <Download class="size-4" aria-hidden="true" />
        Скачать PDF
      </a>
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
