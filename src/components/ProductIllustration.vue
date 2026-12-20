<script setup lang="ts">
import { computed } from 'vue'
import type { IllustrationKind } from '@/data/catalog'

const props = defineProps<{ kind: IllustrationKind; label: string }>()

// Схематичные контуры: трубы — две линии (обводка + тело), фитинги — упрощённые формы.
// Цвета совпадают с токенами: brand #1c64f2, brand-tint-2 #c3ddfd, brand-tint #ebf5ff.
interface Tube {
  d: string
  width: number
}

const TUBE_OUTLINE = '#1c64f2'
const TUBE_BODY = '#e8f2ff'

const tubes = computed<Tube[]>(() => {
  switch (props.kind) {
    case 'pipe':
      return [{ d: 'M12 60H148', width: 24 }]
    case 'elbow45':
      return [{ d: 'M40 112V70L82 28', width: 24 }]
    case 'elbow87':
      return [{ d: 'M40 112V62L118 54', width: 24 }]
    case 'tee':
      return [
        { d: 'M12 60H148', width: 24 },
        { d: 'M80 60V112', width: 24 },
      ]
    case 'tee-reduced':
      return [
        { d: 'M12 60H148', width: 24 },
        { d: 'M80 60V108', width: 16 },
      ]
    default:
      return []
  }
})
</script>

<template>
  <svg
    viewBox="0 0 160 120"
    role="img"
    :aria-label="label"
    class="h-full w-full"
    fill="none"
    stroke-linejoin="round"
    stroke-linecap="butt"
  >
    <!-- Трубы и изогнутые фитинги: обводка + тело -->
    <template v-for="(tube, index) in tubes" :key="index">
      <path :d="tube.d" :stroke="TUBE_OUTLINE" stroke-opacity="0.22" :stroke-width="tube.width + 6" />
      <path :d="tube.d" :stroke="TUBE_BODY" :stroke-width="tube.width" />
    </template>

    <!-- Метки раструба и стыка -->
    <template v-if="kind === 'pipe'">
      <path d="M34 48V72M128 48V72" :stroke="TUBE_OUTLINE" stroke-opacity="0.4" stroke-width="2" />
    </template>

    <!-- Муфта -->
    <template v-if="kind === 'coupling'">
      <rect x="44" y="38" width="72" height="44" rx="5" :fill="TUBE_BODY" :stroke="TUBE_OUTLINE" stroke-width="2" />
      <path d="M60 38V82M100 38V82" :stroke="TUBE_OUTLINE" stroke-opacity="0.35" stroke-width="2" />
    </template>

    <!-- Заглушка -->
    <template v-if="kind === 'cap'">
      <path
        d="M22 42H98Q126 42 126 60Q126 78 98 78H22Z"
        :fill="TUBE_BODY"
        :stroke="TUBE_OUTLINE"
        stroke-width="2"
      />
      <path d="M22 42V78" :stroke="TUBE_OUTLINE" stroke-opacity="0.35" stroke-width="2" />
    </template>

    <!-- Обратный клапан: корпус с заслонкой -->
    <template v-if="kind === 'check-valve'">
      <rect x="10" y="52" width="140" height="16" :fill="TUBE_BODY" :stroke="TUBE_OUTLINE" stroke-width="2" />
      <circle cx="80" cy="60" r="28" fill="#c3ddfd" :stroke="TUBE_OUTLINE" stroke-width="2" />
      <circle cx="80" cy="60" r="10" fill="#ffffff" :stroke="TUBE_OUTLINE" stroke-width="1.5" />
      <path d="M72 58L88 66" :stroke="TUBE_OUTLINE" stroke-width="2" />
    </template>
  </svg>
</template>
