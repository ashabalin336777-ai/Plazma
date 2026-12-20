<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import OrderHeader from '@/components/OrderHeader.vue'
import ProcessStepper from '@/components/ProcessStepper.vue'
import NextStepCard from '@/components/NextStepCard.vue'
import ItemsTable from '@/components/ItemsTable.vue'
import ItemCard from '@/components/ItemCard.vue'
import PayerCard from '@/components/PayerCard.vue'
import TotalNotice from '@/components/TotalNotice.vue'
import StateSwitcher from '@/components/StateSwitcher.vue'
import MobileInvoiceBar from '@/components/MobileInvoiceBar.vue'
import ProductDialog from '@/components/ProductDialog.vue'
import { order } from '@/data/order'
import { PAYMENT_LABELS } from '@/data/states'
import { getProductView } from '@/data/catalog'
import { useOrderState } from '@/composables/useOrderState'
import { buildSteps } from '@/lib/steps'
import { formatRub, sumMatched } from '@/lib/money'

const route = useRoute()
const { stateKey, config, setState } = useOrderState()

const isKnownOrder = computed(() => route.params.id === order.number)

// Итог не хардкодим: считаем по подобранным позициям и сверяем с данными заявки
const processed = order.items.filter((item) => item.status === 'matched').length
const total = sumMatched(order.items)
const integrityOk = total === order.totalKopecks && processed === order.processedCount

const steps = computed(() =>
  buildSteps(config.value, { processed: order.processedCount, total: order.totalCount }, order.invoice.number),
)

const paymentLabel = computed(() => PAYMENT_LABELS[config.value.paymentStatus])
const totalNote = `по ${processed} из ${order.totalCount} позиций`
const totalLabel = `Итого по подобранным позициям (${processed})`

const selectedId = ref<number | null>(null)
const selectedView = computed(() => (selectedId.value === null ? null : getProductView(selectedId.value)))

function openProduct(id: number) {
  selectedId.value = id
}
</script>

<template>
  <div v-if="!isKnownOrder" class="rounded-block border border-line bg-surface p-6 shadow-sm">
    <h1 class="text-xl font-semibold text-ink">Заявка не найдена</h1>
    <p class="mt-2 text-ink-2">В прототипе доступна одна учебная заявка.</p>
    <RouterLink :to="`/orders/${order.number}`" class="mt-4 inline-flex text-brand-button underline-offset-2 hover:underline">
      Открыть заявку №{{ order.number }}
    </RouterLink>
  </div>

  <div v-else class="flex flex-col gap-6 pb-28 lg:pb-0">
    <StateSwitcher :model-value="stateKey" @update:model-value="setState" />

    <div
      v-if="!integrityOk"
      role="alert"
      class="rounded-block border border-danger/30 bg-danger-tint p-4 text-sm text-danger"
    >
      Данные заявки не сходятся: сумма подобранных позиций не равна итогу. Проверьте order.json.
    </div>

    <OrderHeader
      :order-number="order.number"
      :payer="order.payer"
      :invoice="order.invoice"
      :processing-label="config.processingLabel"
      :processing-tone="config.processingTone"
      :payment-label="paymentLabel"
      :payment-tone="config.paymentTone"
      :total-kopecks="total"
      :total-title="config.totalTitle"
      :total-note="totalNote"
    />

    <section class="rounded-block border border-line bg-surface p-5 shadow-sm lg:p-6" aria-labelledby="stages-title">
      <h2 id="stages-title" class="mb-5 text-base font-semibold text-ink">Этапы обработки</h2>
      <ProcessStepper :steps="steps" />
    </section>

    <NextStepCard
      :now="config.now"
      :next="config.next"
      :action-required="config.actionRequired"
      :action-text="config.actionText"
      :invoice-url="order.invoice.url"
      :invoice-filename="order.invoice.filename"
    />

    <section aria-labelledby="items-title" class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 id="items-title" class="text-lg font-semibold text-ink">Позиции заявки</h2>
        <span class="rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand-button">
          Подобрано {{ processed }} из {{ order.totalCount }}
        </span>
      </div>

      <!-- Прогресс подбора: каждый сегмент — одна позиция -->
      <div class="flex gap-1" role="img" :aria-label="`Подобрано ${processed} из ${order.totalCount} позиций`">
        <span
          v-for="item in order.items"
          :key="item.id"
          class="h-1.5 flex-1 rounded-full"
          :class="item.status === 'matched' ? 'bg-brand' : 'bg-warn/50'"
        />
      </div>

      <ItemsTable
        :items="order.items"
        :pending-chip="config.pendingChip"
        :pending-note="config.pendingNote"
        :pending-eta="config.pendingEta"
        :total-label="totalLabel"
        :total-kopecks="total"
        @open="openProduct"
      />

      <div class="flex flex-col gap-3 lg:hidden">
        <ItemCard
          v-for="item in order.items"
          :key="item.id"
          :item="item"
          :pending-chip="config.pendingChip"
          :pending-note="config.pendingNote"
          :pending-eta="config.pendingEta"
          @open="openProduct"
        />
        <div class="flex items-center justify-between rounded-block border border-line bg-surface px-4 py-3 shadow-sm">
          <span class="text-sm font-medium text-ink-2">{{ totalLabel }}</span>
          <span class="text-lg font-semibold tabular-nums text-ink">{{ formatRub(total) }}</span>
        </div>
      </div>
    </section>

    <TotalNotice :text="config.totalNotice" />

    <PayerCard :payer="order.payer" />

    <MobileInvoiceBar
      :total-kopecks="total"
      :caption="config.totalTitle"
      :invoice="order.invoice"
    />

    <ProductDialog
      v-if="selectedView"
      :view="selectedView"
      :pending-eta="config.pendingEta"
      @close="selectedId = null"
    />
  </div>
</template>
