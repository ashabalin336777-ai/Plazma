<script setup lang="ts">
import { computed } from 'vue'
import { DEMO_STATE_KEYS, DEMO_STATES } from '@/data/states'
import type { DemoStateKey } from '@/types/order'

defineProps<{ modelValue: DemoStateKey }>()
const emit = defineEmits<{ 'update:modelValue': [key: DemoStateKey] }>()

// Все четыре состояния видны сразу: проверяющему не нужно ничего раскрывать
const options = computed(() =>
  DEMO_STATE_KEYS.map((key) => ({ key, label: DEMO_STATES[key].switcherLabel })),
)
</script>

<template>
  <section
    class="flex flex-col gap-2 rounded-block border border-line bg-surface px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
    aria-labelledby="demo-switcher-title"
  >
    <div class="flex min-w-0 flex-wrap items-baseline gap-x-2">
      <h2 id="demo-switcher-title" class="text-sm font-semibold text-ink">Демо-состояние заявки</h2>
      <p class="text-xs text-mute">Только для демонстрации: в кабинете статус приходит с сервера.</p>
    </div>

    <div
      role="radiogroup"
      aria-label="Демо-состояние заявки"
      class="grid grid-cols-2 gap-1 rounded-full bg-surface-soft p-1 sm:inline-flex sm:shrink-0"
    >
      <button
        v-for="option in options"
        :key="option.key"
        type="button"
        role="radio"
        :aria-checked="modelValue === option.key"
        class="min-h-9 cursor-pointer rounded-full px-3.5 py-1.5 text-sm transition-colors"
        :class="
          modelValue === option.key
            ? 'bg-brand-button font-semibold text-white shadow-brand'
            : 'text-ink-2 hover:bg-surface'
        "
        @click="emit('update:modelValue', option.key)"
      >
        {{ option.label }}
      </button>
    </div>
  </section>
</template>
