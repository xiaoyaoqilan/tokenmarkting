<template>
  <nav :aria-label="isChinese ? '站点资源' : 'Site resources'" class="flex shrink-0 items-center gap-0.5">
    <RouterLink
      v-for="item in links"
      :key="item.to"
      :to="item.to"
      :aria-label="item.label"
      :title="item.label"
      active-class="bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
      class="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 dark:text-dark-300 dark:hover:bg-dark-800 dark:hover:text-white"
    >
      <Icon :name="item.icon" size="sm" />
      <span :class="compact ? 'hidden sm:inline' : undefined">{{ item.label }}</span>
    </RouterLink>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/Icon.vue'

defineProps<{ compact?: boolean }>()
const { locale, t } = useI18n()
const isChinese = computed(() => locale.value.startsWith('zh'))
const links = computed(() => [
  { to: '/docs', label: t('nav.docs'), icon: 'book' as const },
  { to: '/about', label: isChinese.value ? '关于' : 'About', icon: 'infoCircle' as const },
])
</script>
