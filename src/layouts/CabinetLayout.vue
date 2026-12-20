<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ClipboardList, FileText, Building2, LayoutGrid, Menu, X, Mail, Phone } from 'lucide-vue-next'

type Section = 'orders' | 'documents' | 'requisites' | 'catalog'

const route = useRoute()
const mobileOpen = ref(false)

const navItems: { section: Section; to: string; label: string; icon: typeof ClipboardList }[] = [
  { section: 'orders', to: '/orders', label: 'Заявки', icon: ClipboardList },
  { section: 'documents', to: '/documents', label: 'Документы и счета', icon: FileText },
  { section: 'requisites', to: '/requisites', label: 'Реквизиты', icon: Building2 },
]

const crumbs = computed(() => route.meta.crumbs ?? [])
const activeSection = computed(() => route.meta.section ?? null)

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') mobileOpen.value = false
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="min-h-dvh bg-canvas">
    <!-- Мобильная шапка (до 1024px) -->
    <header class="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-surface px-4 lg:hidden">
      <RouterLink to="/orders" class="flex items-center gap-2 font-semibold text-ink">
        <span class="grid size-8 place-items-center rounded-lg bg-brand-button text-white" aria-hidden="true">
          <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
            <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
          </svg>
        </span>
        Plazma
      </RouterLink>
      <button
        type="button"
        class="grid size-11 place-items-center rounded-full border border-line text-ink-2 hover:bg-surface-soft"
        aria-label="Открыть меню"
        aria-controls="cabinet-drawer"
        :aria-expanded="mobileOpen"
        @click="mobileOpen = true"
      >
        <Menu class="size-5" />
      </button>
    </header>

    <!-- Drawer (до 1024px) -->
    <div v-if="mobileOpen" class="fixed inset-0 z-40 lg:hidden">
      <div class="absolute inset-0 bg-ink/40" aria-hidden="true" @click="mobileOpen = false" />
      <aside
        id="cabinet-drawer"
        class="absolute inset-y-0 left-0 flex w-[min(20rem,85vw)] flex-col gap-4 overflow-y-auto bg-surface p-4 shadow-lg"
        aria-label="Меню кабинета"
      >
        <div class="flex items-center justify-between">
          <span class="font-semibold text-ink">Меню</span>
          <button
            type="button"
            class="grid size-11 place-items-center rounded-full hover:bg-surface-soft"
            aria-label="Закрыть меню"
            @click="mobileOpen = false"
          >
            <X class="size-5" />
          </button>
        </div>
        <RouterLink
          to="/catalog"
          class="flex h-11 items-center justify-center gap-2 rounded-full bg-brand-button font-medium text-white"
        >
          <LayoutGrid class="size-4" /> Каталог
        </RouterLink>
        <nav aria-label="Разделы кабинета">
          <ul class="flex flex-col gap-1">
            <li v-for="item in navItems" :key="item.section">
              <RouterLink
                :to="item.to"
                class="flex h-11 items-center gap-3 rounded-full px-4 text-ink-2 hover:bg-surface-soft"
                :class="{ 'bg-surface-soft font-medium text-ink': activeSection === item.section }"
                :aria-current="activeSection === item.section ? 'page' : undefined"
              >
                <component :is="item.icon" class="size-5" />
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>
      </aside>
    </div>

    <!-- Сайдбар: узкая «рейка» с иконками на 1024–1279px, полный 256px — от 1280px -->
    <div class="lg:grid lg:grid-cols-[5rem_minmax(0,1fr)] lg:gap-6 lg:p-4 xl:grid-cols-[16rem_minmax(0,1fr)]">
      <aside
        class="hidden lg:sticky lg:top-4 lg:flex lg:h-[calc(100dvh-2rem)] lg:flex-col lg:items-stretch lg:gap-4 lg:self-start lg:rounded-block lg:border lg:border-line lg:bg-surface lg:p-3 lg:shadow-sm xl:p-4"
        aria-label="Боковое меню"
      >
        <RouterLink
          to="/orders"
          class="flex items-center justify-center gap-2 px-2 pt-1 font-semibold text-ink xl:justify-start"
          aria-label="Plazma — к заявкам"
        >
          <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-button text-white" aria-hidden="true">
            <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
              <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
            </svg>
          </span>
          <span class="hidden xl:inline">Plazma</span>
        </RouterLink>

        <RouterLink
          to="/catalog"
          class="flex h-11 items-center justify-center gap-2 rounded-full bg-brand-button font-medium text-white shadow-brand hover:bg-brand-hover active:bg-brand-press"
          :aria-label="'Каталог'"
          :aria-current="activeSection === 'catalog' ? 'page' : undefined"
        >
          <LayoutGrid class="size-4 shrink-0" aria-hidden="true" />
          <span class="hidden xl:inline">Каталог</span>
        </RouterLink>

        <nav aria-label="Разделы кабинета">
          <ul class="flex flex-col gap-1">
            <li v-for="item in navItems" :key="item.section">
              <RouterLink
                :to="item.to"
                :aria-label="item.label"
                :title="item.label"
                class="flex h-11 items-center justify-center gap-3 rounded-full text-ink-2 hover:bg-surface-soft xl:justify-start xl:px-4"
                :class="{ 'bg-surface-soft font-medium text-ink': activeSection === item.section }"
                :aria-current="activeSection === item.section ? 'page' : undefined"
              >
                <component
                  :is="item.icon"
                  class="size-5 shrink-0"
                  :class="activeSection === item.section ? 'text-brand' : ''"
                  aria-hidden="true"
                />
                <span class="hidden xl:inline">{{ item.label }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <!-- Учебная заглушка менеджера (от 1280px) -->
        <div class="mt-auto hidden rounded-block border border-line bg-surface-alt p-4 xl:block">
          <div class="flex items-center gap-3">
            <span class="relative grid size-10 shrink-0 place-items-center rounded-xl bg-brand-button font-semibold text-white" aria-hidden="true">
              ИМ
              <span class="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-surface bg-ok" />
            </span>
            <div class="min-w-0">
              <p class="text-sm font-semibold text-ink">Учебный менеджер</p>
              <p class="text-xs text-mute">Менеджер по заявке · демо</p>
            </div>
          </div>
          <ul class="mt-3 flex flex-col gap-1 text-sm text-ink-2">
            <li class="flex items-center gap-2 break-all"><Mail class="size-4 shrink-0 text-mute-2" aria-hidden="true" /> manager@example.com</li>
            <li class="flex items-center gap-2"><Phone class="size-4 shrink-0 text-mute-2" aria-hidden="true" /> +7 (000) 000-00-00</li>
          </ul>
        </div>
      </aside>

      <!-- Контент -->
      <div class="min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 text-sm text-mute lg:px-0 lg:pt-0">
          <nav aria-label="Навигация по разделам">
            <ol class="flex flex-wrap items-center gap-1.5">
              <li v-for="(crumb, index) in crumbs" :key="index" class="flex items-center gap-1.5">
                <span v-if="index > 0" aria-hidden="true">/</span>
                <span :class="index === crumbs.length - 1 ? 'font-medium text-ink' : ''">{{ crumb }}</span>
              </li>
            </ol>
          </nav>
          <span class="rounded-full bg-warn-tint px-3 py-1 text-xs font-medium text-warn-text">Учебные данные</span>
        </div>

        <main class="min-w-0 px-4 pb-8 pt-4 lg:px-0 lg:pt-4">
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>
