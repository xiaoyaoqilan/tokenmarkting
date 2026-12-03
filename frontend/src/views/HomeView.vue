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
      <nav class="landing-nav" :aria-label="isChinese ? '主导航' : 'Main navigation'">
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
          <LocaleSwitcher class="hidden sm:inline-flex" />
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
      <section class="landing-hero" aria-labelledby="landing-title">
        <div class="landing-brand">
          <img
            :src="siteLogo || '/logo.svg'"
            alt=""
            width="104"
            height="104"
            fetchpriority="high"
            class="landing-hero-logo"
          />
          <span>{{ siteName }}</span>
        </div>
        <h1 id="landing-title">{{ t('home.heroSubtitle') }}</h1>
        <p>{{ siteSubtitle }}</p>
      </section>

      <section class="landing-card-row" :aria-label="isChinese ? '模型接入' : 'Model access'">
        <article v-for="provider in providers" :key="provider.name" class="landing-provider">
          <div class="min-w-0">
            <h2>{{ provider.name }}</h2>
            <p>{{ provider.description }}</p>
          </div>
          <div :class="['landing-provider-symbol', 'landing-symbol-' + provider.tone]" aria-hidden="true">
            <Icon :name="provider.icon" size="xl" />
          </div>
        </article>
      </section>

      <section class="landing-features" :aria-label="isChinese ? '平台功能' : 'Gateway features'">
        <article v-for="feature in features" :key="feature.name">
          <span class="landing-feature-symbol"><Icon :name="feature.icon" size="md" aria-hidden="true" /></span>
          <h2>{{ feature.name }}</h2>
          <p>{{ feature.description }}</p>
        </article>
      </section>
    </main>

    <footer class="landing-footer">
      <span>&copy; {{ currentYear }} {{ siteName }}</span>
      <nav :aria-label="isChinese ? '页脚导航' : 'Footer navigation'">
        <RouterLink to="/docs">{{ t('home.viewDocs') }}</RouterLink>
        <RouterLink to="/about">{{ isChinese ? '关于本站' : 'About' }}</RouterLink>
        <a v-if="docUrl" :href="docUrl" target="_blank" rel="noopener noreferrer">{{ isChinese ? '扩展文档' : 'More docs' }}</a>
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

const { t, locale } = useI18n()
const isChinese = computed(() => locale.value.startsWith('zh'))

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

const providers = computed(() => [
  { name: 'OpenAI', icon: 'server', tone: 'ink', description: isChinese.value
    ? '使用 OpenAI 兼容接口，接入 Codex 与支持自定义 API 地址的客户端。'
    : 'Use the OpenAI-compatible API with Codex and clients that support a custom endpoint.' },
  { name: 'Anthropic', icon: 'sparkles', tone: 'coral', description: isChinese.value
    ? '支持 Anthropic Messages 接口，适合 Claude Code 与其他兼容工具。'
    : 'Use the Anthropic Messages API with Claude Code and other compatible tools.' },
  { name: 'Google', icon: 'globe', tone: 'blue', description: isChinese.value
    ? '通过兼容接口接入 Gemini，实际可用模型以本站分组为准。'
    : 'Connect to Gemini through compatible endpoints. Models depend on your group.' },
] as const)

const features = computed(() => [
  { icon: 'key', name: isChinese.value ? '统一密钥' : 'One API key', description: isChinese.value ? '在控制台创建密钥，按分组接入模型。' : 'Create a key and access models in your group.' },
  { icon: 'swap', name: isChinese.value ? '接口兼容' : 'Compatible APIs', description: isChinese.value ? '按客户端选择适合的接口和 Base URL。' : 'Choose the API and base URL for your client.' },
  { icon: 'chart', name: isChinese.value ? '用量明细' : 'Usage records', description: isChinese.value ? '登录后查询请求记录和额度消耗。' : 'Sign in to review requests and usage.' },
  { icon: 'book', name: isChinese.value ? '接入文档' : 'Setup guides', description: isChinese.value ? '查找 Claude Code、Codex 与 API 配置示例。' : 'Find Claude Code, Codex, and API configuration examples.' },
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
.landing-wordmark { @apply flex min-w-0 items-center gap-2.5 text-base font-bold tracking-tight; }
.landing-wordmark img { @apply h-9 w-9 shrink-0 rounded-lg object-contain; }
.landing-wordmark span { @apply truncate; }
.landing-actions { @apply ml-auto flex max-w-full flex-wrap items-center justify-end gap-1 rounded-xl bg-slate-100/80 p-1 dark:bg-dark-800/80; }
.landing-icon { @apply inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-white hover:text-slate-950 dark:text-dark-200 dark:hover:bg-dark-700 dark:hover:text-white; }
.landing-action-primary { @apply inline-flex min-h-9 shrink-0 items-center rounded-lg bg-primary-500 px-3 text-sm font-semibold text-primary-950 hover:bg-primary-400; }
.landing-action-secondary { @apply inline-flex min-h-9 shrink-0 items-center rounded-lg px-2.5 text-sm font-semibold text-slate-700 hover:bg-white dark:text-dark-200 dark:hover:bg-dark-700; }

.landing-main { @apply mx-auto w-full max-w-[1320px] flex-1 px-4 sm:px-7; }
.landing-hero { @apply mx-auto max-w-[52rem] px-2 pb-7 pt-12 text-center sm:pb-9 sm:pt-16; }
.landing-brand { @apply flex flex-wrap items-center justify-center gap-4 text-[clamp(2rem,7vw,4.5rem)] font-black leading-none tracking-tight sm:gap-6; }
.landing-brand span { @apply min-w-0 [overflow-wrap:anywhere]; }
.landing-hero-logo { @apply h-[clamp(4.5rem,12vw,6.5rem)] w-[clamp(4.5rem,12vw,6.5rem)] shrink-0 rounded-[1.2rem] object-contain shadow-lg ring-1 ring-black/5 dark:ring-white/10; }
.landing-hero h1 { @apply mt-6 text-[clamp(1.4rem,4vw,2.7rem)] font-semibold leading-tight; color: var(--site-title-gold); }
.landing-hero p { @apply mx-auto mt-3 max-w-xl whitespace-pre-wrap text-sm leading-relaxed text-slate-600 [overflow-wrap:anywhere] dark:text-dark-300 sm:text-base; }
.landing-hero::after { @apply mx-auto mt-7 block h-px w-20 bg-slate-300 dark:bg-dark-600; content: ''; }

.landing-card-row { @apply flex flex-wrap justify-center gap-3.5 md:gap-4; }
.landing-provider { @apply flex w-full min-w-0 items-center justify-between gap-3 rounded-3xl border border-slate-200/70 p-4 dark:border-dark-700 sm:p-5; background-color: var(--site-card); box-shadow: var(--site-card-shadow); }
.landing-provider h2 { @apply text-xl font-bold tracking-tight sm:text-2xl; }
.landing-provider p { @apply mt-2 text-sm leading-relaxed text-slate-600 dark:text-dark-300; }
.landing-provider-symbol { @apply grid h-[clamp(3.25rem,9vw,5.25rem)] w-[clamp(3.25rem,9vw,5.25rem)] shrink-0 place-items-center rounded-2xl; }
.landing-symbol-ink { @apply bg-gray-100 text-gray-800 dark:bg-dark-700 dark:text-dark-100; }
.landing-symbol-coral { @apply bg-[#fbedeb] text-[#a94640] dark:bg-[#462d2c] dark:text-[#f2a39f]; }
.landing-symbol-blue { @apply bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300; }

.landing-features { @apply my-10 grid grid-cols-2 gap-3 border-y border-slate-200 py-6 dark:border-dark-700 sm:my-14 sm:gap-4 lg:grid-cols-4; }
.landing-features article { @apply min-w-0 rounded-2xl border border-slate-200/70 p-3 sm:p-4 dark:border-dark-700; background-color: var(--site-card); box-shadow: var(--site-card-shadow); }
.landing-feature-symbol { @apply inline-flex rounded-lg bg-primary-50 p-2 text-primary-700 dark:bg-primary-950/40 dark:text-primary-300; }
.landing-features h2 { @apply mt-2 text-base font-semibold; color: var(--site-title-gold); }
.landing-features p { @apply mt-1 text-sm leading-relaxed text-slate-600 dark:text-dark-300; }
.landing-footer { @apply mx-auto flex w-full max-w-[1320px] flex-wrap justify-between gap-4 px-4 pb-7 text-xs text-slate-600 dark:text-dark-300 sm:px-7; }
.landing-footer nav { @apply flex flex-wrap gap-x-4 gap-y-2; }
.landing-footer a:hover { @apply text-primary-700 underline dark:text-primary-300; }
@media (min-width: 640px) {
  .landing-provider { width: calc((100% - .875rem) / 2); }
}
@media (min-width: 768px) {
  .landing-provider { width: calc((100% - 1rem) / 2); }
}
@media (min-width: 1080px) {
  .landing-provider { width: calc((100% - 2rem) / 3); }
}
</style>
