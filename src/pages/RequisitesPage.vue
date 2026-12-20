<script setup lang="ts">
import PayerCard from '@/components/PayerCard.vue'
import { order } from '@/data/order'
</script>

<template>
  <div class="flex flex-col gap-5">
    <div>
      <h1 class="text-2xl font-semibold text-ink">Реквизиты</h1>
      <p class="mt-1 text-sm text-ink-2">
        Реквизиты плательщика заявки №{{ order.number }}. Все данные вымышленные и учебные.
      </p>
    </div>

    <div class="max-w-2xl">
      <PayerCard :payer="order.payer" />
    </div>
  </div>
</template>
