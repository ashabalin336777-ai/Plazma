<script setup lang="ts">
import { Check, Clock } from 'lucide-vue-next'
import type { StepView } from '@/lib/steps'

defineProps<{ steps: StepView[] }>()

const statusText: Record<StepView['status'], string> = {
  done: 'пройден',
  current: 'текущий этап',
  attention: 'текущий этап, нужно действие покупателя',
  upcoming: 'ещё не начат',
}
</script>

<template>
  <nav aria-label="Этапы обработки заявки">
    <ol class="flex flex-col lg:flex-row">
      <li
        v-for="(step, index) in steps"
        :key="step.title"
        class="relative flex gap-3 pb-6 lg:flex-1 lg:flex-col lg:items-center lg:pb-0 lg:text-center"
        :aria-current="step.status === 'current' || step.status === 'attention' ? 'step' : undefined"
      >
        <span
          class="relative z-10 grid size-8 shrink-0 place-items-center rounded-full"
          :class="{
            'bg-brand text-white': step.status === 'done',
            'bg-brand-tint text-brand-button ring-2 ring-brand': step.status === 'current',
            'bg-warn-tint text-warn-text ring-2 ring-warn': step.status === 'attention',
            'border-2 border-line-strong bg-surface text-mute-2': step.status === 'upcoming',
          }"
          aria-hidden="true"
        >
          <Check v-if="step.status === 'done'" class="size-4" />
          <Clock v-else-if="step.status === 'attention'" class="size-4" />
          <span v-else-if="step.status === 'current'" class="size-2.5 rounded-full bg-brand" />
          <span v-else class="size-2 rounded-full bg-line-strong" />
        </span>

        <div class="min-w-0 pt-0.5">
          <p
            class="text-sm leading-5"
            :class="step.status === 'upcoming' ? 'text-mute' : 'font-semibold text-ink'"
          >
            {{ step.title }}
          </p>
          <p v-if="step.subtitle" class="text-sm text-mute" :class="{ 'text-warn-text': step.status === 'attention' }">
            {{ step.subtitle }}
          </p>
          <span class="sr-only">— {{ statusText[step.status] }}</span>
        </div>

        <span
          v-if="index < steps.length - 1"
          aria-hidden="true"
          class="absolute left-4 top-8 w-0.5 h-[calc(100%-2rem)] lg:left-[calc(50%+1rem)] lg:top-4 lg:h-0.5 lg:w-[calc(100%-2rem)]"
          :class="step.status === 'done' ? 'bg-brand' : 'bg-line-strong'"
        />
      </li>
    </ol>
  </nav>
</template>
