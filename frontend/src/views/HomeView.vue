<template>
  <!-- Custom Home Content: Full Page Mode -->
  <div v-if="hasHomeContent" class="min-h-screen">
    <!-- iframe mode -->
    <iframe
      v-if="isHomeContentUrl"
      :src="homeContent.trim()"
      class="h-screen w-full border-0"
      allowfullscreen
    ></iframe>
    <!-- HTML mode - SECURITY: homeContent is admin-only setting, XSS risk is acceptable -->
    <div v-else v-html="homeContent"></div>
  </div>

  <!-- Compact Home Page -->
  <div
    v-else-if="compactHomeEnabled"
    data-testid="compact-home"
    class="flex min-h-screen flex-col bg-gray-50 text-gray-900 dark:bg-dark-950 dark:text-white"
  >
    <header class="border-b border-gray-200 px-4 py-4 sm:px-6 dark:border-dark-800">
      <nav class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <img
            :src="siteLogo || '/logo.svg'"
            alt="Logo"
            class="h-9 w-9 shrink-0 rounded-lg object-contain"
          />
          <span class="min-w-0 truncate text-base font-semibold">{{ siteName }}</span>
        </div>
        <div class="flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2">
          <PublicSiteAnnouncement :auto-open="!isAuthenticated" />
          <LocaleSwitcher />
          <SiteResourcesNav compact />
          <router-link
            v-if="showModelPlazaEntry"
            to="/model-plaza"
            class="flex h-10 shrink-0 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-dark-400 dark:hover:bg-dark-800 dark:hover:text-white"
            :title="t('nav.modelPlaza')"
          >
            <Icon name="grid" size="md" />
            <span class="hidden sm:inline">{{ t('nav.modelPlaza') }}</span>
          </router-link>
          <button
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-dark-400 dark:hover:bg-dark-800"
            :title="isDark ? t('home.switchToLight') : t('home.switchToDark')"
            @click="toggleTheme"
          >
            <Icon v-if="isDark" name="sun" size="md" />
            <Icon v-else name="moon" size="md" />
          </button>
          <router-link
            :to="isAuthenticated ? dashboardPath : '/login'"
            class="inline-flex min-h-10 shrink-0 items-center justify-center rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
          >
            {{ isAuthenticated ? t('home.dashboard') : t('home.login') }}
          </router-link>
        </div>
      </nav>
    </header>

    <main class="flex min-w-0 flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <div class="min-w-0 max-w-2xl text-center">
        <img
          :src="siteLogo || '/logo.svg'"
          alt="Logo"
          class="mx-auto mb-6 h-20 w-20 rounded-2xl object-contain"
        />
        <h1 class="[overflow-wrap:anywhere] text-3xl font-bold md:text-4xl">{{ siteName }}</h1>
        <p class="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] text-base text-gray-600 dark:text-dark-300">{{ siteSubtitle }}</p>
        <router-link
          :to="isAuthenticated ? dashboardPath : '/login'"
          class="mt-8 inline-flex min-h-10 items-center justify-center rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-700"
        >
          {{ isAuthenticated ? t('home.goToDashboard') : t('home.login') }}
        </router-link>
      </div>
    </main>

    <footer class="min-w-0 border-t border-gray-200 px-4 py-5 text-center text-sm text-gray-500 [overflow-wrap:anywhere] sm:px-6 dark:border-dark-800 dark:text-dark-400">
      &copy; {{ currentYear }} {{ siteName }}
    </footer>
  </div>

  <!-- Default Home Page -->
  <div v-else class="landing-shell">
    <header class="landing-header">
      <nav class="landing-nav" :aria-label="t('home.setupNav.main')">
        <RouterLink to="/home" class="landing-wordmark">
          <img :src="siteLogo || '/logo.svg'" alt="" width="40" height="40" />
          <span>{{ siteName }}</span>
        </RouterLink>
        <div class="landing-actions">
          <PublicSiteAnnouncement :auto-open="!isAuthenticated" />
          <SiteResourcesNav compact />
          <RouterLink
            v-if="showModelPlazaEntry"
            to="/model-plaza"
            class="landing-icon"
            :title="t('nav.modelPlaza')"
            :aria-label="t('nav.modelPlaza')"
          >
            <Icon name="grid" size="sm" aria-hidden="true" />
          </RouterLink>
          <button type="button" class="landing-icon" :aria-label="themeLabel" :title="themeLabel" @click="toggleTheme">
            <Icon :name="isDark ? 'sun' : 'moon'" size="sm" aria-hidden="true" />
          </button>
          <LocaleSwitcher class="shrink-0" />
          <RouterLink v-if="isAuthenticated" :to="dashboardPath" class="landing-action-primary">
            {{ t('home.dashboard') }}
          </RouterLink>
          <template v-else>
            <RouterLink to="/login" :class="registrationEnabled ? 'landing-action-secondary' : 'landing-action-primary'">
              {{ t('home.login') }}
            </RouterLink>
            <RouterLink v-if="registrationEnabled" to="/register" class="landing-action-primary">
              {{ t('auth.signUp') }}
            </RouterLink>
          </template>
        </div>
      </nav>
    </header>

    <main class="landing-main">
      <section class="landing-hero sage-hero morning-hero quiet-daylight" aria-labelledby="landing-title">
        <div class="landing-kicker">
          <Icon name="sun" size="sm" aria-hidden="true" />
          {{ t('home.setupHero.eyebrow') }}
        </div>
        <h1 id="landing-title">
          {{ t('home.setupHero.title') }}
        </h1>
        <p>{{ t('home.setupHero.description') }}</p>
        <div class="landing-start-actions">
          <button type="button" class="landing-start-primary sage-cta" @click="chooseGuide" aria-controls="landing-quick-guides">
            {{ t('home.setupHero.action') }}
            <span class="sage-cta-arrow"><Icon name="arrowRight" size="sm" aria-hidden="true" /></span>
          </button>
          <RouterLink to="/docs" class="morning-docs">{{ t('home.setupHero.docs') }}</RouterLink>
        </div>
      </section>

      <section ref="guideSection" id="landing-quick-guides" class="landing-access" :aria-label="t('home.setupNav.guides')">
        <div class="landing-card-row">
          <RouterLink v-for="entry in guides" :key="entry.path" :to="entry.path" class="landing-guide">
            <span class="landing-guide-icon"><Icon :name="entry.icon" size="md" aria-hidden="true" /></span>
            <span class="landing-guide-copy">
              <span>{{ entry.name }}</span>
              <small>{{ entry.description }}</small>
            </span>
            <Icon name="arrowRight" size="sm" class="landing-guide-arrow" aria-hidden="true" />
          </RouterLink>
        </div>
      </section>
    </main>

    <footer class="landing-footer">
      <span>&copy; {{ currentYear }} {{ siteName }}</span>
      <nav :aria-label="t('home.setupNav.footer')">
        <RouterLink to="/docs">{{ t('home.viewDocs') }}</RouterLink>
        <RouterLink to="/about">{{ t('home.setupNav.about') }}</RouterLink>
        <a v-if="docUrl" :href="docUrl" target="_blank" rel="noopener noreferrer">{{ t('home.setupNav.moreDocs') }}</a>
        <a :href="githubUrl" target="_blank" rel="noopener noreferrer">{{ t('home.viewOnGithub') }}</a>
      </nav>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore, useAppStore } from '@/stores'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import Icon from '@/components/icons/Icon.vue'
import { sanitizeUrl } from '@/utils/url'
import SiteResourcesNav from '@/components/layout/SiteResourcesNav.vue'
import { FeatureFlags, isFeatureFlagEnabled } from '@/utils/featureFlags'

import PublicSiteAnnouncement from '@/components/common/PublicSiteAnnouncement.vue'

const { t } = useI18n()

const authStore = useAuthStore()
const appStore = useAppStore()

// Site settings - directly from appStore (already initialized from injected config)
const siteName = computed(() => appStore.cachedPublicSettings?.site_name || appStore.siteName || 'Sub2API')
const siteLogo = computed(() => sanitizeUrl(appStore.cachedPublicSettings?.site_logo || appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }))
const siteSubtitle = computed(() => appStore.cachedPublicSettings?.site_subtitle || 'AI API Gateway Platform')
const docUrl = computed(() => sanitizeUrl(appStore.cachedPublicSettings?.doc_url || appStore.docUrl || ''))
const homeContent = computed(() => appStore.cachedPublicSettings?.home_content || '')
const hasHomeContent = computed(() => homeContent.value.trim().length > 0)
const compactHomeEnabled = computed(() => appStore.cachedPublicSettings?.compact_home_enabled === true)
const modelPlazaEnabled = computed(() => isFeatureFlagEnabled(FeatureFlags.modelPlaza))

// Check if homeContent is a URL (for iframe display)
const isHomeContentUrl = computed(() => {
  const content = homeContent.value.trim()
  return content.startsWith('http://') || content.startsWith('https://')
})

// Theme
const isDark = ref(document.documentElement.classList.contains('dark'))

// GitHub URL
const githubUrl = 'https://github.com/Wei-Shaw/sub2api'

// Auth state
const isAuthenticated = computed(() => authStore.isAuthenticated)
const modelPlazaRequiresAuth = computed(
  () => appStore.cachedPublicSettings?.model_plaza_require_auth === true,
)
const showModelPlazaEntry = computed(
  () => modelPlazaEnabled.value && (isAuthenticated.value || !modelPlazaRequiresAuth.value),
)
const isAdmin = computed(() => authStore.isAdmin)
const dashboardPath = computed(() => isAdmin.value ? '/admin/dashboard' : '/dashboard')
const registrationEnabled = computed(() => appStore.cachedPublicSettings?.registration_enabled === true && !appStore.backendModeEnabled)
const themeLabel = computed(() => t(isDark.value ? 'home.switchToLight' : 'home.switchToDark'))

const guideSection = ref<HTMLElement | null>(null)

function chooseGuide() {
  const section = guideSection.value
  if (!section) return
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
  section.scrollIntoView?.({ behavior, block: 'nearest' })
  section.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true })
}

const guides = computed(() => [
  { name: 'Codex', icon: 'server', path: '/docs#codex', description: t('home.setupGuides.codex') },
  { name: 'Claude Code', icon: 'sparkles', path: '/docs#claude-code-windows', description: t('home.setupGuides.claude') },
  { name: t('home.setupGuides.api'), icon: 'link', path: '/docs#example', description: t('home.setupGuides.example') },
] as const)

// Current year for footer
const currentYear = computed(() => new Date().getFullYear())

// Toggle theme
function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

// Initialize theme
function initTheme() {
  const savedTheme = localStorage.getItem('theme')
  if (
    savedTheme === 'dark' ||
    (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
  ) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
}

onMounted(() => {
  initTheme()

  // Check auth state
  authStore.checkAuth()

  // Ensure public settings are loaded (will use cache if already loaded from injected config)
  if (!appStore.publicSettingsLoaded) {
    appStore.fetchPublicSettings()
  }
})
</script>

<style scoped>
.landing-shell {
  @apply flex min-h-screen flex-col bg-slate-50 text-slate-950 dark:bg-dark-950 dark:text-white;
  background-image: var(--site-warm-wash);
}
.landing-header {
  @apply sticky top-0 z-20 border-b border-slate-200/75 bg-gray-50/90 backdrop-blur dark:border-dark-700 dark:bg-dark-900/90;
}
.landing-nav { @apply mx-auto flex min-h-16 max-w-[1440px] flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 sm:px-6; }
.landing-wordmark { @apply flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight; }
.landing-wordmark img { @apply h-9 w-9 shrink-0 rounded-lg object-contain; }
.landing-wordmark span { @apply truncate; }
.landing-actions { @apply flex max-w-full flex-wrap items-center justify-end gap-1 rounded-xl bg-slate-100/80 p-1 dark:bg-dark-800/80; margin-inline-start: auto; }
.landing-icon { @apply inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-white hover:text-slate-950 dark:text-dark-200 dark:hover:bg-dark-700 dark:hover:text-white; }
.landing-action-primary { @apply inline-flex min-h-9 shrink-0 items-center rounded-lg bg-primary-100 px-3 text-sm font-medium text-primary-900 hover:bg-primary-200 dark:bg-primary-900/40 dark:text-primary-100; }
.landing-action-secondary { @apply inline-flex min-h-9 shrink-0 items-center rounded-lg px-2.5 text-sm font-semibold text-slate-700 hover:bg-white dark:text-dark-200 dark:hover:bg-dark-700; }

/* 暖光集中在左上角；内容与操作仍用纸白、灰杉和留白。 */
.landing-main { @apply mx-auto w-full max-w-6xl flex-1 px-4 sm:px-8; }
.sage-hero {
  @apply relative isolate mt-4 overflow-hidden rounded-[2rem] px-4 pb-16 pt-12 text-center sm:mt-7 sm:px-10 sm:pb-24 sm:pt-20;
  background:
    linear-gradient(119deg, transparent 12%, rgb(255 255 255 / .46) 31%, transparent 53%),
    radial-gradient(ellipse at 15% -12%, #f5dfaa 0%, rgb(255 244 213 / .48) 25%, transparent 62%),
    radial-gradient(ellipse at 97% 110%, #e5efe7 1%, transparent 64%),
    #fbfcf5;
}
.landing-kicker { @apply inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium; color: var(--site-sage-heading); background: var(--site-sage-card); }
.landing-kicker :deep(svg) { color: #926626; }
.landing-hero h1 { @apply mt-4 text-[clamp(1.85rem,5vw,3.65rem)] font-semibold leading-tight tracking-tight; color: var(--site-sage-ink); max-inline-size: 26ch; margin-inline: auto; text-wrap: balance; overflow-wrap: anywhere; }
.landing-hero p { @apply mx-auto mt-4 max-w-xl text-sm leading-relaxed sm:text-base; color: var(--site-sage-muted); text-wrap: pretty; overflow-wrap: anywhere; }
.landing-start-actions { @apply mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2; }
.morning-docs { @apply inline-flex min-h-11 items-center justify-center rounded-full px-3 text-sm font-medium underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-700; color: var(--site-sage-heading); }
.sage-cta {
  @apply inline-flex min-h-12 items-center gap-2.5 rounded-full bg-primary-700 px-4 py-2 text-sm font-semibold text-white transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-700 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[.98];
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .16), 0 5px 13px rgb(50 86 73 / .15);
}
.sage-cta:hover { @apply bg-primary-800; }
.sage-cta-arrow { @apply grid h-6 w-6 place-items-center rounded-full bg-white/15; }

.landing-access { @apply relative mx-auto -mt-6 mb-12 max-w-5xl scroll-mt-24 px-3 sm:-mt-8 sm:mb-16 sm:px-7; }
.landing-card-row { @apply grid gap-2.5 md:grid-cols-3 md:gap-3; }
.landing-guide {
  @apply flex min-h-14 min-w-0 items-center gap-3 rounded-[1.5rem] border px-4 py-3 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700 motion-safe:hover:-translate-y-0.5;
  color: var(--site-sage-ink);
  background: var(--site-sage-card);
  border-color: var(--site-sage-outline);
}
.landing-guide:hover { box-shadow: 0 6px 14px rgb(45 74 62 / .09); }
.landing-guide-icon { @apply grid h-9 w-9 shrink-0 place-items-center rounded-xl; background: var(--site-sage-surface); color: var(--site-sage-heading); }
.landing-guide-copy { @apply min-w-0 flex-1 text-sm font-semibold; }
.landing-guide-copy small { @apply mt-0.5 block text-xs font-normal leading-relaxed; color: var(--site-sage-muted); }
.landing-guide-arrow { @apply shrink-0; color: var(--site-sage-muted); }
:global(.dark) .sage-hero { background: radial-gradient(ellipse at 78% 17%, #35483e, transparent 65%), #252c27; }
.landing-footer { @apply mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-4 border-t border-gray-200/80 px-5 pb-8 pt-5 text-xs text-gray-600 dark:border-dark-700 dark:text-dark-300 sm:px-8; }
.landing-footer nav { @apply flex flex-wrap gap-x-4 gap-y-2; }
.landing-footer a:hover { @apply text-primary-700 underline dark:text-primary-300; }
</style>
