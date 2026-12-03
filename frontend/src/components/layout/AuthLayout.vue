<template>
  <div class="auth-shell">
    <header class="auth-topbar">
      <div class="auth-topbar-inner">
        <RouterLink to="/home" class="auth-wordmark" :aria-label="siteName">
          <img :src="brandImage" alt="" class="auth-mark" />
          <span class="auth-wordmark-name">{{ siteName }}</span>
        </RouterLink>
        <div class="auth-tools">
          <PublicSiteAnnouncement />
          <SiteResourcesNav compact />
          <button type="button" class="btn-ghost btn-icon" :aria-label="themeLabel" :title="themeLabel" @click="toggleTheme">
            <Icon :name="isDark ? 'sun' : 'moon'" size="sm" />
          </button>
          <LocaleSwitcher class="hidden sm:inline-flex" />
          <RouterLink v-if="mayRegister" :to="isRegister ? '/login' : '/register'" class="btn btn-secondary shrink-0 whitespace-nowrap px-3 py-1.5 text-xs">
            {{ t(isRegister ? 'auth.signIn' : 'auth.signUp') }}
          </RouterLink>
        </div>
      </div>
    </header>

    <main class="auth-main">
      <div class="auth-stage" :class="{ 'auth-stage-register': isRegister }">
        <aside class="auth-switch-band" :aria-label="siteName">
          <div class="auth-switch-content">
            <span class="auth-switch-tag">{{ siteName }}</span>
            <h2>{{ isRegister ? t('auth.alreadyHaveAccount') : mayRegister ? t('auth.dontHaveAccount') : siteName }}</h2>
            <p>{{ isRegister ? t('auth.signInToAccount') : mayRegister ? t('auth.signUpToStart', { siteName }) : siteSubtitle }}</p>
            <RouterLink :to="isRegister ? '/login' : mayRegister ? '/register' : '/docs'" class="auth-switch-link">
              {{ isRegister ? t('auth.signIn') : mayRegister ? t('auth.signUp') : t('nav.docs') }}
              <span aria-hidden="true">↗</span>
            </RouterLink>
          </div>
        </aside>

        <section class="auth-form-panel">
          <div class="auth-form-brand">
            <img :src="brandImage" alt="" class="auth-mark" />
            <div class="min-w-0">
              <p class="font-bold text-gray-950 dark:text-white">{{ siteName }}</p>
              <p class="text-xs leading-relaxed text-gray-500 dark:text-dark-300">{{ siteSubtitle }}</p>
            </div>
          </div>
          <nav v-if="mayRegister && isAuthEntry" class="auth-mobile-tabs" :aria-label="siteName">
            <RouterLink to="/login" active-class="auth-tab-active">{{ t('auth.signIn') }}</RouterLink>
            <RouterLink to="/register" active-class="auth-tab-active">{{ t('auth.signUp') }}</RouterLink>
          </nav>
          <slot />
          <div v-if="$slots.footer" class="mt-5 border-t border-gray-200/70 pt-4 text-center text-sm dark:border-dark-700">
            <slot name="footer" />
          </div>
        </section>
      </div>
      <footer class="auth-copyright">&copy; {{ currentYear }} {{ siteName }}</footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores'
import { sanitizeUrl } from '@/utils/url'
import Icon from '@/components/icons/Icon.vue'
import LocaleSwitcher from '@/components/common/LocaleSwitcher.vue'
import SiteResourcesNav from './SiteResourcesNav.vue'
import PublicSiteAnnouncement from '@/components/common/PublicSiteAnnouncement.vue'

const appStore = useAppStore()
const route = useRoute()
const { t } = useI18n()
const siteName = computed(() => appStore.siteName || 'Sub2API')
const brandImage = computed(() => sanitizeUrl(appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }) || '/logo.svg')
const siteSubtitle = computed(() => appStore.cachedPublicSettings?.site_subtitle || 'Subscription to API Conversion Platform')
const mayRegister = computed(() => appStore.cachedPublicSettings?.registration_enabled === true && !appStore.backendModeEnabled)
const isRegister = computed(() => route?.path === '/register')
const isAuthEntry = computed(() => route?.path === '/login' || route?.path === '/register')
const currentYear = new Date().getFullYear()
const isDark = ref(document.documentElement.classList.contains('dark'))
const themeLabel = computed(() => t(isDark.value ? 'nav.lightMode' : 'nav.darkMode'))

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

onMounted(() => {
  appStore.fetchPublicSettings()
})
</script>

<style scoped>
.auth-shell {
  @apply min-h-screen bg-slate-50 text-slate-950 dark:bg-dark-950 dark:text-white;
  background-image: var(--site-daylight-canvas);
}
.auth-topbar {
  @apply sticky top-0 z-20 border-b border-slate-200/80 bg-gray-50/90 backdrop-blur dark:border-dark-700 dark:bg-dark-900/90;
}
.auth-topbar-inner {
  @apply mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-2 px-3 sm:px-6;
}
.auth-tools { @apply flex min-w-0 items-center gap-1 sm:gap-2; }
.auth-wordmark { @apply flex min-w-0 items-center gap-2 text-sm font-bold tracking-tight sm:text-base; }
.auth-wordmark-name { @apply truncate; }
.auth-mark { @apply h-8 w-8 shrink-0 rounded-lg object-contain sm:h-9 sm:w-9; }
.auth-main {
  @apply mx-auto flex max-w-[1200px] flex-col justify-center px-5 py-8 sm:px-8 sm:py-12;
  min-height: calc(100svh - 4rem);
}
.auth-stage { @apply relative isolate grid items-center; }
.auth-switch-band {
  @apply relative hidden min-h-[270px] items-center overflow-hidden rounded-[1.35rem] border border-primary-200/90 text-gray-950 dark:border-dark-700 dark:text-white;
  grid-area: 1 / 1;
  background: var(--site-daylight-panel);
}
.auth-switch-band::after {
  position: absolute;
  right: -4rem;
  bottom: -20rem;
  width: 34rem;
  height: 34rem;
  content: '';
  border: 1px solid rgb(108 152 133 / .17);
  border-radius: 50%;
  box-shadow: 0 0 0 32px rgb(108 152 133 / .07), 0 0 0 64px rgb(108 152 133 / .03);
  pointer-events: none;
}
.auth-switch-content {
  @apply relative z-10 flex w-1/2 flex-col items-start gap-3 px-[clamp(1.5rem,5vw,4.25rem)] py-10;
}
.auth-stage-register .auth-switch-content { margin-inline-start: auto; }
.auth-switch-tag { @apply rounded-full border border-primary-200 bg-white/65 px-2.5 py-1 text-xs font-medium text-primary-800 dark:border-primary-800 dark:bg-dark-900/60 dark:text-primary-200; }
.auth-switch-content h2 { @apply m-0 text-2xl font-bold tracking-tight sm:text-3xl; }
.auth-switch-content p { @apply m-0 text-sm leading-relaxed text-slate-600 dark:text-dark-200; }
.auth-switch-link {
  @apply mt-1 inline-flex min-h-10 items-center gap-2 rounded-lg border border-primary-300 bg-white/70 px-4 text-sm font-semibold text-primary-800 transition-colors hover:bg-white dark:border-primary-800 dark:bg-dark-900/40 dark:text-primary-200 dark:hover:bg-dark-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-200;
}
.auth-form-panel {
  @apply relative z-10 w-full max-w-md justify-self-center rounded-[1.75rem] border border-slate-200 bg-white p-5 dark:border-dark-700 dark:bg-dark-900 sm:p-8;
  box-shadow: var(--site-card-shadow);
  grid-area: 1 / 1;
}
.auth-form-panel :deep(h2) { color: var(--site-sage-heading); }
.auth-form-panel :deep(.btn-primary) { background: var(--site-auth-submit); color: #fff; }
.auth-form-panel :deep(.btn-primary:hover:not(:disabled)) { background: var(--site-auth-submit-hover); }
.auth-form-brand { @apply mb-5 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-dark-700; }
.auth-form-brand .auth-mark { @apply h-10 w-10; }
.auth-mobile-tabs { @apply mb-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-dark-800; }
.auth-mobile-tabs > a { @apply rounded-lg px-2 py-2 text-center text-sm font-medium text-slate-600 dark:text-dark-300; }
.auth-mobile-tabs > .auth-tab-active { @apply bg-white text-primary-700 shadow-sm dark:bg-dark-700 dark:text-primary-200; }
.auth-copyright { @apply mt-6 text-center text-xs text-slate-500 dark:text-dark-400; }

@media (min-width: 768px) {
  .auth-switch-band { display: flex; }
  .auth-form-panel {
    width: calc(50% - clamp(.75rem, 3vw, 2.5rem));
    max-width: none;
    min-height: 31rem;
    margin-inline-end: clamp(.75rem, 3vw, 2.5rem);
    justify-self: end;
  }
  .auth-stage-register .auth-form-panel {
    margin-inline-start: clamp(.75rem, 3vw, 2.5rem);
    margin-inline-end: 0;
    justify-self: start;
  }
  .auth-mobile-tabs { display: none; }
}
</style>
