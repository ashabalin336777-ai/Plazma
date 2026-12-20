<script setup lang="ts">
import { computed, ref } from 'vue'
import { Download, LoaderCircle } from 'lucide-vue-next'
import { order } from '@/data/order'
import type { PendingOffer } from '@/data/pendingOffers'
import { saveBytes } from '@/lib/download'
import { buildUpdatedInvoiceModel, renderInvoicePdf, UPDATED_INVOICE_FILENAME } from '@/lib/invoicePdf'
import { loadRobotoFonts } from '@/lib/robotoFonts'

const props = withDefaults(
  defineProps<{
    offer: PendingOffer | null
    compact?: boolean
    /** Кнопка на всю ширину (мобильная панель) */
    block?: boolean
    /** Показывать вторичную ссылку на исходный счёт под кнопкой */
    showOriginalLink?: boolean
  }>(),
  { compact: false, block: false, showOriginalLink: true },
)

const status = ref<'idle' | 'loading' | 'error'>('idle')

const primaryClass = computed(() =>
  [
    'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-button font-medium text-white shadow-brand hover:bg-brand-hover active:bg-brand-press disabled:cursor-wait disabled:opacity-70',
    props.compact ? 'h-10 px-4 text-sm' : 'h-11 px-5 text-base',
    props.block ? 'w-full' : '',
  ].join(' '),
)

const originalLinkClass = 'text-sm font-medium text-brand-button underline-offset-2 hover:underline'

async function downloadUpdated() {
  if (props.offer === null) return
  status.value = 'loading'
  try {
    const model = buildUpdatedInvoiceModel(props.offer, order)
    const bytes = await renderInvoicePdf(model, await loadRobotoFonts())
    saveBytes(bytes, UPDATED_INVOICE_FILENAME)
    status.value = 'idle'
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <div class="flex flex-col gap-2" :class="block ? 'items-stretch' : 'items-start'">
    <!-- Без выбора по позиции 10: исходный учебный счёт на 9 позиций -->
    <a
      v-if="offer === null"
      :href="order.invoice.url"
      :download="order.invoice.filename"
      :class="primaryClass"
    >
      <Download class="size-4" aria-hidden="true" />
      Скачать счёт PDF
    </a>

    <!-- С выбором: обновлённый счёт на 10 позиций, формируется на клиенте -->
    <template v-else>
      <button type="button" :class="primaryClass" :disabled="status === 'loading'" @click="downloadUpdated">
        <LoaderCircle v-if="status === 'loading'" class="size-4 animate-spin" aria-hidden="true" />
        <Download v-else class="size-4" aria-hidden="true" />
        {{ status === 'loading' ? 'Готовим PDF…' : 'Скачать обновлённый счёт PDF' }}
      </button>
      <a
        v-if="showOriginalLink"
        :href="order.invoice.url"
        :download="order.invoice.filename"
        :class="originalLinkClass"
      >
        Исходный счёт (9 поз.)
      </a>
      <p v-if="status === 'error'" role="alert" class="text-xs text-danger">
        Не удалось сформировать PDF. Попробуйте ещё раз или скачайте исходный счёт.
      </p>
    </template>
  </div>
</template>
