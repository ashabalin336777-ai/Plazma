<script setup lang="ts">
import { ref } from 'vue'
import { Check, Copy } from 'lucide-vue-next'
import type { Payer } from '@/types/order'

defineProps<{ payer: Payer }>()

const copiedKey = ref<string | null>(null)
let resetTimer: ReturnType<typeof setTimeout> | undefined

async function copy(key: string, value: string) {
  try {
    await navigator.clipboard.writeText(value)
    copiedKey.value = key
    clearTimeout(resetTimer)
    resetTimer = setTimeout(() => (copiedKey.value = null), 1500)
  } catch {
    // Буфер обмена недоступен (например, http без secure context) — молча оставляем текст выделяемым
    copiedKey.value = null
  }
}
</script>

<template>
  <section class="rounded-block border border-line bg-surface p-5 shadow-sm" aria-labelledby="payer-title">
    <div class="flex items-start justify-between gap-3">
      <h2 id="payer-title" class="text-lg font-semibold text-ink">Плательщик</h2>
      <span class="shrink-0 rounded-full bg-warn-tint px-2.5 py-1 text-xs font-medium text-warn-text">Учебные данные</span>
    </div>

    <p class="mt-3 font-medium text-ink">{{ payer.name }}</p>

    <dl class="mt-4 flex flex-col gap-3 text-sm">
      <div class="flex items-center justify-between gap-3">
        <dt class="text-mute">ИНН / КПП</dt>
        <dd class="flex items-center gap-2 tabular-nums text-ink">
          {{ payer.inn }} / {{ payer.kpp }}
          <button
            type="button"
            class="grid size-8 place-items-center rounded-full border border-line text-ink-2 hover:bg-surface-soft"
            :aria-label="copiedKey === 'inn' ? 'ИНН скопирован' : 'Скопировать ИНН'"
            @click="copy('inn', payer.inn)"
          >
            <Check v-if="copiedKey === 'inn'" class="size-4 text-ok" />
            <Copy v-else class="size-4" />
          </button>
          <button
            type="button"
            class="grid size-8 place-items-center rounded-full border border-line text-ink-2 hover:bg-surface-soft"
            :aria-label="copiedKey === 'kpp' ? 'КПП скопирован' : 'Скопировать КПП'"
            @click="copy('kpp', payer.kpp)"
          >
            <Check v-if="copiedKey === 'kpp'" class="size-4 text-ok" />
            <Copy v-else class="size-4" />
          </button>
        </dd>
      </div>
      <div class="flex justify-between gap-3">
        <dt class="text-mute">Адрес</dt>
        <dd class="text-right text-ink">{{ payer.address }}</dd>
      </div>
      <div class="flex justify-between gap-3">
        <dt class="text-mute">E-mail</dt>
        <dd class="break-all text-right text-ink">{{ payer.email }}</dd>
      </div>
    </dl>

    <p class="mt-4 rounded-block bg-surface-alt p-3 text-xs text-mute">
      {{ payer.note }}
    </p>
  </section>
</template>
