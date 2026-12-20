<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import OrderHeader from '@/components/OrderHeader.vue'
import ProcessStepper from '@/components/ProcessStepper.vue'
import NextStepCard from '@/components/NextStepCard.vue'
import ItemsTable from '@/components/ItemsTable.vue'
import ItemCard from '@/components/ItemCard.vue'
import ShippingSummary from '@/components/ShippingSummary.vue'
import PayerCard from '@/components/PayerCard.vue'
import TotalNotice from '@/components/TotalNotice.vue'
import StateSwitcher from '@/components/StateSwitcher.vue'
import MobileInvoiceBar from '@/components/MobileInvoiceBar.vue'
import ProductDialog from '@/components/ProductDialog.vue'
import OfferDialog from '@/components/OfferDialog.vue'
import { order } from '@/data/order'
import { PAYMENT_LABELS } from '@/data/states'
import { getProductView } from '@/data/catalog'
import { DEMO_OFFER_NOTE, PENDING_OFFERS, type PendingOffer } from '@/data/pendingOffers'
import { useOrderState } from '@/composables/useOrderState'
import { usePendingSelection } from '@/composables/usePendingSelection'
import { buildSteps } from '@/lib/steps'
import { formatRub, sumMatched } from '@/lib/money'
import { buildOfferPricing, buildShippingGroups } from '@/lib/pricing'

const route = useRoute()
const { stateKey, config, setState } = useOrderState()
const { selectedOffer, selectOffer, clearSelection } = usePendingSelection()

const isKnownOrder = computed(() => route.params.id === order.number)

// Итог не хардкодим: считаем по подобранным позициям и сверяем с данными заявки.
// Базовый итог по счёту не меняется от выбора варианта по позиции 10.
const processed = order.items.filter((item) => item.status === 'matched').length
const integrityOk = sumMatched(order.items) === order.totalKopecks && processed === order.processedCount

const pricing = computed(() => buildOfferPricing(order.items, selectedOffer.value))
const shippingGroups = computed(() => buildShippingGroups(order.items, selectedOffer.value))

// С выбранным вариантом по позиции 10 все позиции заявки подобраны (включая выбранную)
const processedWithOffer = computed(() => (selectedOffer.value ? processed + 1 : processed))

const steps = computed(() =>
  buildSteps(config.value, { processed: processedWithOffer.value, total: order.totalCount }, order.invoice.number),
)

const paymentLabel = computed(() => PAYMENT_LABELS[config.value.paymentStatus])
const totalNote = `по ${processed} из ${order.totalCount} позиций`
const totalLabel = `Итого по подобранным позициям (${processed})`

const positionsChip = computed(() =>
  selectedOffer.value
    ? `Подобрано ${processedWithOffer.value} из ${order.totalCount} (включая выбранный вариант по поз. 10)`
    : `Подобрано ${processed} из ${order.totalCount}`,
)

const demoTotal = computed(() =>
  pricing.value.withOfferKopecks === null ? null : { totalKopecks: pricing.value.withOfferKopecks, note: DEMO_OFFER_NOTE },
)

// Тексты «Что сейчас» / «Что дальше» следуют за выбором варианта по позиции 10, если состояние это поддерживает
const nowText = computed(() =>
  selectedOffer.value && config.value.withOffer ? config.value.withOffer.now : config.value.now,
)
const nextText = computed(() =>
  selectedOffer.value && config.value.withOffer ? config.value.withOffer.next : config.value.next,
)

const totalText = computed(() =>
  selectedOffer.value
    ? `Обновлённый расчёт по всем 10 позициям (включая выбранный вариант по позиции 10) — ${formatRub(pricing.value.withOfferKopecks ?? pricing.value.baseKopecks)}. Обновлённый учебный PDF-счёт доступен для скачивания; исходный счёт на 9 позиций (${formatRub(pricing.value.baseKopecks)}) также сохранён рядом.`
    : config.value.totalNotice,
)

const pendingItem = computed(() => order.items.find((item) => item.status === 'pending') ?? null)
const pendingQuantity = computed(() => pendingItem.value?.quantity ?? 0)
const pendingUnit = computed(() => pendingItem.value?.unit ?? 'шт.')

const selectedId = ref<number | null>(null)
const selectedView = computed(() => (selectedId.value === null ? null : getProductView(selectedId.value)))
const offersOpen = ref(false)

function openProduct(id: number) {
  selectedId.value = id
}

function chooseOffer(id: PendingOffer['id']) {
  selectOffer(id)
  offersOpen.value = false
}

function openOffers() {
  offersOpen.value = true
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
      :total-kopecks="pricing.baseKopecks"
      :total-title="config.totalTitle"
      :total-note="totalNote"
      :offer-total-kopecks="pricing.withOfferKopecks"
      :offer="selectedOffer"
    />

    <StateSwitcher :model-value="stateKey" @update:model-value="setState" />

    <section class="rounded-block border border-line bg-surface p-5 shadow-sm lg:p-6" aria-labelledby="stages-title">
      <h2 id="stages-title" class="mb-5 text-base font-semibold text-ink">Этапы обработки</h2>
      <ProcessStepper :steps="steps" />
    </section>

    <NextStepCard
      :now="nowText"
      :next="nextText"
      :action-required="config.actionRequired"
      :action-text="config.actionText"
      :offer="selectedOffer"
    />

    <section aria-labelledby="items-title" class="flex flex-col gap-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h2 id="items-title" class="text-lg font-semibold text-ink">Позиции заявки</h2>
        <span class="rounded-full bg-brand-tint px-3 py-1 text-sm font-medium text-brand-button">
          {{ positionsChip }}
        </span>
      </div>

      <!-- Прогресс подбора: каждый сегмент — одна позиция -->
      <div class="flex gap-1" role="img" :aria-label="positionsChip">
        <span
          v-for="item in order.items"
          :key="item.id"
          class="h-1.5 flex-1 rounded-full"
          :class="
            item.status === 'matched' ? 'bg-brand' : selectedOffer ? 'bg-brand/40' : 'bg-warn/50'
          "
        />
      </div>

      <ShippingSummary :groups="shippingGroups" />

      <ItemsTable
        :items="order.items"
        :pending-chip="config.pendingChip"
        :pending-note="config.pendingNote"
        :pending-eta="config.pendingEta"
        :selected-offer="selectedOffer"
        :total-label="totalLabel"
        :total-kopecks="pricing.baseKopecks"
        @open="openProduct"
        @open-offers="openOffers"
        @reset-offer="clearSelection"
      />

      <div class="flex flex-col gap-3 lg:hidden">
        <ItemCard
          v-for="item in order.items"
          :key="item.id"
          :item="item"
          :pending-chip="config.pendingChip"
          :pending-note="config.pendingNote"
          :pending-eta="config.pendingEta"
          :offer="selectedOffer"
          @open="openProduct"
          @open-offers="openOffers"
          @reset-offer="clearSelection"
        />
        <div class="flex items-center justify-between rounded-block border border-line bg-surface px-4 py-3 shadow-sm">
          <span class="text-sm font-medium text-ink-2">{{ totalLabel }}</span>
          <span class="text-lg font-semibold tabular-nums text-ink">{{ formatRub(pricing.baseKopecks) }}</span>
        </div>
      </div>
    </section>

    <TotalNotice :text="totalText" :demo="demoTotal" />

    <PayerCard :payer="order.payer" />

    <MobileInvoiceBar
      :total-kopecks="pricing.withOfferKopecks ?? pricing.baseKopecks"
      :caption="selectedOffer ? 'С позицией 10 (демо)' : config.totalTitle"
      :offer="selectedOffer"
    />

    <ProductDialog
      v-if="selectedView"
      :view="selectedView"
      :pending-eta="config.pendingEta"
      @close="selectedId = null"
    />

    <OfferDialog
      v-if="offersOpen && pendingItem"
      :offers="PENDING_OFFERS"
      :quantity="pendingQuantity"
      :unit="pendingUnit"
      :selected-id="selectedOffer?.id ?? null"
      @select="chooseOffer"
      @close="offersOpen = false"
    />
  </div>
</template>
