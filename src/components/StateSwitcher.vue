<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronRight, FlaskConical } from 'lucide-vue-next'
import { DEMO_STATE_KEYS, DEMO_STATES } from '@/data/states'
import type { DemoStateKey } from '@/types/order'

defineProps<{ modelValue: DemoStateKey }>()
const emit = defineEmits<{ 'update:modelValue': [key: DemoStateKey] }>()

// По умолчанию свёрнута на всех ширинах: не перекрывает таблицу позиций.
// Заголовок виден всегда, раскрывается по клику.
const open = ref(false)

const options = computed(() =>
  DEMO_STATE_KEYS.map((key) => ({ key, label: DEMO_STATES[key].switcherLabel })),
)
</script>

<template>
  <section
    class="z-20 rounded-block border border-line bg-surface shadow-md lg:fixed lg:bottom-4 lg:right-4 lg:w-[360px]"
    aria-labelledby="demo-switcher-title"
  >
    <button
      type="button"
      class="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
      :aria-expanded="open"
      aria-controls="demo-switcher-body"
      @click="open = !open"
    >
      <span class="flex items-center gap-2 text-sm font-semibold text-ink" id="demo-switcher-title">
        <FlaskConical class="size-4 text-brand-button" aria-hidden="true" />
        Демо-режим: состояние заявки
      </span>
      <ChevronRight class="size-4 text-mute transition-transform" :class="open ? 'rotate-90' : ''" aria-hidden="true" />
    </button>

    <div v-show="open" id="demo-switcher-body" class="flex flex-col gap-3 border-t border-line px-4 pb-4 pt-3">
      <div
        role="radiogroup"
        aria-label="Состояние заявки"
        class="grid grid-cols-1 gap-1.5 rounded-block bg-surface-soft p-1 sm:grid-cols-2"
      >
        <button
          v-for="option in options"
          :key="option.key"
          type="button"
          role="radio"
          :aria-checked="modelValue === option.key"
          class="min-h-10 rounded-full px-3 py-2 text-left text-sm transition-colors"
          :class="
            modelValue === option.key
              ? 'bg-surface font-semibold text-ink shadow-sm'
              : 'text-ink-2 hover:bg-surface/60'
          "
          @click="emit('update:modelValue', option.key)"
        >
          {{ option.label }}
        </button>
      </div>
      <p class="text-xs text-mute">Только для демонстрации — в реальном кабинете статус приходит с сервера.</p>
    </div>
  </section>
</template>
