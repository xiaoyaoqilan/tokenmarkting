<template>
  <button
    type="button"
    class="public-notice-trigger btn-ghost"
    :aria-label="copy.title"
    :title="copy.title"
    aria-haspopup="dialog"
    :aria-expanded="open"
    @click="open = true"
  >
    <Icon name="bell" size="md" aria-hidden="true" />
    <span class="public-notice-count" aria-hidden="true">{{ notices.length }}</span>
  </button>

  <BaseDialog
    :show="open"
    :title="copy.title"
    width="normal"
    :z-index="115"
    @close="closeForSession"
  >
    <div class="notice-brief">
      <section class="notice-brief-feature">
        <div>
          <span class="notice-brief-label"><Icon name="infoCircle" size="sm" aria-hidden="true" /> {{ copy.introTitle }}</span>
          <p class="mt-2 text-sm leading-6">{{ copy.introBody }}</p>
        </div>
        <RouterLink to="/docs" class="notice-brief-link" @click="closeForSession">
          {{ copy.docs }} <Icon name="arrowRight" size="sm" aria-hidden="true" />
        </RouterLink>
      </section>

      <ol class="notice-brief-list" :aria-label="copy.details">
        <li v-for="notice in notices" :key="notice.id">
          <span class="notice-brief-icon"><Icon name="shield" size="sm" aria-hidden="true" /></span>
          <div class="min-w-0">
            <p class="notice-brief-category">{{ copy.details }}</p>
            <h4 class="text-sm font-semibold text-gray-950 dark:text-white">{{ notice.title }}</h4>
            <p class="mt-1 text-sm leading-6 text-gray-600 dark:text-dark-200">{{ notice.body }}</p>
          </div>
        </li>
      </ol>
    </div>

    <template #footer>
      <button type="button" class="btn public-notice-action public-notice-today" @click="closeForToday">{{ copy.dismissToday }}</button>
      <button type="button" class="btn public-notice-action" @click="closeForSession">{{ copy.close }}</button>
    </template>
  </BaseDialog>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseDialog from '@/components/common/BaseDialog.vue'
import Icon from '@/components/icons/Icon.vue'

const props = withDefaults(defineProps<{ autoOpen?: boolean }>(), { autoOpen: false })
const { locale } = useI18n()
const open = ref(false)
const mounted = ref(false)
const sessionKey = 'sub2api.public-site-announcement.v1.session-dismissed'
const todayKey = 'sub2api.public-site-announcement.v1.daily-dismissed'
const isChinese = computed(() => (locale?.value ?? 'zh-CN').toLowerCase().startsWith('zh'))

const copy = computed(() => isChinese.value ? {
  title: '系统公告',
  introTitle: '新用户接入',
  details: '排查提示',
  introBody: '如果还没有密钥，请先登录，在控制台的「API 密钥」中新建；再按文档配置你的工具。',
  docs: '查看接入文档',
  startTitle: '工具连不上怎么办？',
  startBody: '先核对接口地址、密钥和账户可用的模型分组。求助时可以贴报错，不要贴完整密钥。',
  dismissToday: '今日关闭',
  close: '关闭公告',
} : {
  title: 'System announcements',
  introTitle: 'New users',
  details: 'Troubleshooting',
  introBody: 'Sign in to create an API key, then follow the guide for your tool.',
  docs: 'Read the setup guide',
  startTitle: 'Tool not connecting?',
  startBody: 'Check the API base URL, key, and model group. Share the error when asking for help, not the full key.',
  dismissToday: 'Hide for today',
  close: 'Close announcements',
})

// Explicitly public site guidance only. Never read from the authenticated
// announcement store, since its data can be targeted to individual users.
const notices = computed(() => [{
  id: 'getting-started',
  title: copy.value.startTitle,
  body: copy.value.startBody,
}])

function browserDay() {
  const now = new Date()
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('-')
}

function readDismissal(kind: 'sessionStorage' | 'localStorage', key: string) {
  try {
    return window[kind].getItem(key)
  } catch {
    return null
  }
}

function writeDismissal(kind: 'sessionStorage' | 'localStorage', key: string, value: string) {
  try {
    window[kind].setItem(key, value)
  } catch {
    // Browsers can block storage; the modal remains manually usable.
  }
}

function closeForSession() {
  writeDismissal('sessionStorage', sessionKey, '1')
  open.value = false
}

function closeForToday() {
  writeDismissal('localStorage', todayKey, browserDay())
  open.value = false
}

onMounted(() => { mounted.value = true })
watch([mounted, () => props.autoOpen], ([ready, autoOpen]) => {
  if (!ready || !autoOpen) return
  if (readDismissal('sessionStorage', sessionKey)) return
  if (readDismissal('localStorage', todayKey) === browserDay()) return
  open.value = true
})
</script>

<style scoped>
.public-notice-trigger {
  @apply relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg p-0;
}
.public-notice-count {
  @apply pointer-events-none absolute -right-0.5 -top-0.5 flex h-[1rem] min-w-[1rem] items-center justify-center rounded-full border border-white bg-primary-700 px-0.5 text-[10px] font-semibold leading-none text-white dark:border-dark-900 dark:bg-primary-500 dark:text-dark-950;
}
.notice-brief { @apply grid gap-4; }
:global(html:not(.dark) .notice-brief) {
  --site-sage-surface: #fff;
  --site-sage-card: #fff;
}
.notice-brief-feature {
  @apply grid gap-2 rounded-[1.25rem] border px-4 py-3.5;
  color: var(--site-sage-ink);
  border-color: var(--site-sage-outline);
  background: var(--site-sage-surface);
}
.notice-brief-label {
  @apply inline-flex items-center gap-1.5 text-xs font-semibold;
  color: var(--site-sage-heading);
}
.notice-brief-link {
  @apply inline-flex min-h-9 items-center justify-self-start gap-1.5 rounded-full px-2.5 text-xs font-semibold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600;
  color: var(--site-sage-heading);
  background: var(--site-sage-card);
}
.notice-brief-list { @apply m-0 list-none p-0; }
.notice-brief-list li {
  @apply flex gap-3 border-t px-1 py-3;
  border-color: var(--site-sage-outline);
}
.notice-brief-icon {
  @apply grid h-8 w-8 shrink-0 place-items-center rounded-xl;
  background: var(--site-sage-surface);
  color: var(--site-sage-heading);
}
.notice-brief-category { @apply mb-0.5 text-xs; color: var(--site-sage-muted); }
.public-notice-action { @apply bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-dark-700 dark:text-dark-100 dark:hover:bg-dark-600; }
.public-notice-today { @apply bg-transparent text-gray-700 hover:bg-gray-100 dark:text-dark-200; }
</style>
