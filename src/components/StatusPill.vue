<script setup lang="ts">
import { computed } from 'vue'
import type { Tone } from '@/data/states'

const props = withDefaults(defineProps<{ tone?: Tone; prefix?: string }>(), {
  tone: 'neutral',
  prefix: undefined,
})

const toneClass = computed(() => {
  switch (props.tone) {
    case 'brand':
      return 'bg-brand-tint text-brand-button'
    case 'ok':
      return 'bg-ok-tint text-ok-text'
    case 'warn':
      return 'bg-warn-tint text-warn-text'
    default:
      return 'bg-surface-soft text-ink-2'
  }
})
</script>

<template>
  <span
    class="inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-sm font-medium"
    :class="toneClass"
  >
    <span v-if="prefix" class="font-normal text-mute">{{ prefix }}</span>
    <slot />
  </span>
</template>
