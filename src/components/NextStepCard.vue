<script setup lang="ts">
import { computed } from 'vue'
import { CircleAlert, CircleCheck } from 'lucide-vue-next'
import InvoiceActions from '@/components/InvoiceActions.vue'
import type { PendingOffer } from '@/data/pendingOffers'

const props = defineProps<{
  now: string
  next: string
  actionRequired: boolean
  actionText: string | null
  offer: PendingOffer | null
}>()

const actionLabel = computed(() => props.actionText ?? 'Действие не требуется')
</script>

<template>
  <section class="rounded-block border border-line bg-surface p-5 shadow-sm" aria-labelledby="next-step-title">
    <h2 id="next-step-title" class="sr-only">Что происходит с заявкой</h2>

    <div class="grid gap-5 md:grid-cols-3 md:gap-6">
      <div>
        <p class="text-xs font-medium uppercase tracking-wide text-mute">Что сейчас</p>
        <p class="mt-1.5 text-ink">{{ now }}</p>
      </div>

      <div>
        <p class="text-xs font-medium uppercase tracking-wide text-mute">Что дальше</p>
        <p class="mt-1.5 text-ink">{{ next }}</p>
      </div>

      <div
        class="rounded-block p-4"
        :class="actionRequired ? 'bg-warn-tint' : 'bg-ok-tint'"
      >
        <p class="text-xs font-medium uppercase tracking-wide text-mute">Нужно ли действие</p>
        <p
          class="mt-1.5 flex items-start gap-2 font-medium"
          :class="actionRequired ? 'text-warn-text' : 'text-ok-text'"
        >
          <CircleAlert v-if="actionRequired" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <CircleCheck v-else class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {{ actionLabel }}
        </p>
        <div v-if="actionRequired" class="mt-3">
          <InvoiceActions :offer="offer" compact />
        </div>
      </div>
    </div>
  </section>
</template>
