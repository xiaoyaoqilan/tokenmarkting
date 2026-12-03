<template>
  <div class="console-shell min-h-screen bg-gray-50 text-gray-900 dark:bg-dark-950 dark:text-white">
    <AppHeader />

    <main class="console-content" data-layout="console-content">
      <slot />
    </main>

    <nav
      v-if="authStore.user"
      class="console-dock"
      data-layout="console-dock"
      :aria-label="t('common.toggleMenu')"
    >
      <RouterLink
        v-for="item in dockLinks"
        :id="item.id"
        :key="item.path"
        :to="item.path"
        :data-tour="item.tour"
        :title="item.label"
        class="dock-link"
        exact-active-class="dock-link-active"
        @click="advanceTour(item.selector)"
      >
        <Icon :name="item.icon" size="md" aria-hidden="true" />
        <span class="dock-label">{{ item.label }}</span>
      </RouterLink>
      <button
        type="button"
        class="dock-link"
        :title="t('common.toggleMenu')"
        :aria-label="t('common.toggleMenu')"
        aria-controls="console-menu"
        :aria-expanded="appStore.mobileOpen"
        @click="appStore.toggleMobileSidebar()"
      >
        <Icon name="menu" size="md" aria-hidden="true" />
      </button>
    </nav>

    <AppSidebar />
  </div>
</template>

<script setup lang="ts">
import '@/styles/onboarding.css'
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/Icon.vue'
import { useAppStore } from '@/stores'
import { useAuthStore } from '@/stores/auth'
import { useOnboardingTour } from '@/composables/useOnboardingTour'
import { useOnboardingStore } from '@/stores/onboarding'
import AppSidebar from './AppSidebar.vue'
import AppHeader from './AppHeader.vue'

const appStore = useAppStore()
const authStore = useAuthStore()
const { t } = useI18n()
const isAdmin = computed(() => authStore.user?.role === 'admin')

interface DockLink {
  path: string
  label: string
  icon: 'grid' | 'users' | 'key' | 'chart' | 'user'
  id?: string
  tour?: string
  selector?: string
}

const dockLinks = computed<DockLink[]>(() => {
  const dashboard: DockLink = {
    path: isAdmin.value ? '/admin/dashboard' : '/dashboard',
    label: t('nav.dashboard'),
    icon: 'grid'
  }
  const keys: DockLink = {
    path: '/keys',
    label: t('nav.apiKeys'),
    icon: 'key',
    tour: 'sidebar-my-keys',
    selector: '[data-tour="sidebar-my-keys"]'
  }

  if (isAdmin.value) {
    return [
      dashboard,
      { path: '/admin/groups', label: t('nav.groups'), icon: 'grid', id: 'sidebar-group-manage', selector: '#sidebar-group-manage' },
      { path: '/admin/accounts', label: t('nav.accounts'), icon: 'users', id: 'sidebar-channel-manage', selector: '#sidebar-channel-manage' },
      keys,
      { path: '/admin/usage', label: t('nav.usage'), icon: 'chart' }
    ]
  }

  if (appStore.backendModeEnabled) return []
  return [
    dashboard,
    keys,
    ...(!authStore.isSimpleMode ? [{ path: '/usage', label: t('nav.usage'), icon: 'chart' as const }] : []),
    { path: '/profile', label: t('nav.profile'), icon: 'user' }
  ]
})

const { replayTour } = useOnboardingTour({
  storageKey: isAdmin.value ? 'admin_guide' : 'user_guide',
  autoStart: true
})

const onboardingStore = useOnboardingStore()

function advanceTour(selector?: string) {
  if (selector && onboardingStore.isCurrentStep(selector)) onboardingStore.nextStep(500)
}

onMounted(() => {
  onboardingStore.setReplayCallback(replayTour)
})

defineExpose({ replayTour })
</script>

<style scoped>
.console-shell { background-image: var(--site-daylight-canvas); }
.console-content {
  position: relative;
  width: 100%;
  min-width: 0;
  padding: 0.75rem 0.625rem calc(5.75rem + env(safe-area-inset-bottom, 0px));
}
.console-dock {
  @apply fixed z-30 flex items-center gap-1 rounded-[1.25rem] border p-1.5;
  border-color: var(--site-sage-outline);
  background-color: var(--site-sage-card);
  box-shadow: var(--site-card-shadow);
  left: 50%;
  bottom: calc(0.75rem + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  max-width: calc(100% - 1rem);
  width: max-content;
}
.dock-link {
  @apply flex shrink-0 items-center justify-center gap-2 rounded-xl px-2 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 dark:text-dark-300 dark:hover:bg-dark-800 dark:hover:text-white;
  min-width: 2.5rem;
  min-height: 2.5rem;
}
.dock-link-active {
  @apply bg-primary-50 text-primary-800 dark:bg-primary-900/40 dark:text-primary-200;
}
.dock-label {
  @apply sr-only;
}
@media (min-width: 768px) {
  .console-content {
    padding: 1.5rem 1.5rem calc(6rem + env(safe-area-inset-bottom, 0px));
  }
  .dock-link {
    padding-inline: 0.75rem;
  }
  .dock-label {
    @apply not-sr-only;
  }
}
</style>
