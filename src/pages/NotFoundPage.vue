<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { order } from '@/data/order'
</script>

<template>
  <div class="rounded-block border border-line bg-surface p-6 shadow-sm">
    <h1 class="text-xl font-semibold text-ink">Страница не найдена</h1>
    <p class="mt-2 text-ink-2">Такого раздела в прототипе нет.</p>
    <RouterLink
      :to="`/orders/${order.number}`"
      class="mt-4 inline-flex text-brand-button underline-offset-2 hover:underline"
    >
      Перейти к заявке №{{ order.number }}
    </RouterLink>
  </div>
</template>
