<script setup lang="ts">
import { ref, watch } from 'vue'
import { Package } from 'lucide-vue-next'

// Фото товара на белом фоне: вписывается целиком (object-contain), без обрезки.
// Если файла нет или он не загрузился — иконка-заглушка.
// Размер задаётся снаружи через class (например, `size-14` или `size-full`).
const props = withDefaults(defineProps<{ src: string | null; alt?: string }>(), { alt: '' })

const failed = ref(false)
watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <div class="relative overflow-hidden bg-white">
    <img
      v-if="src && !failed"
      :src="src"
      :alt="alt"
      loading="lazy"
      decoding="async"
      class="absolute inset-0 h-full w-full object-contain"
      @error="failed = true"
    />
    <div v-else class="absolute inset-0 grid place-items-center">
      <Package class="size-1/2 text-mute-2" aria-hidden="true" />
    </div>
  </div>
</template>
