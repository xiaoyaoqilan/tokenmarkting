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
    width="wide"
    :z-index="115"
    @close="closeForSession"
  >
    <section class="public-notice-intro">
      <Icon name="infoCircle" size="md" class="shrink-0 text-primary-700 dark:text-primary-300" aria-hidden="true" />
      <div>
        <h4 class="text-sm font-semibold text-primary-900 dark:text-primary-100">{{ copy.introTitle }}</h4>
        <p class="mt-1 text-sm leading-6 text-primary-900/80 dark:text-primary-100/80">{{ copy.introBody }}</p>
        <RouterLink to="/docs" class="public-notice-docs" @click="closeForSession">
          <Icon name="book" size="sm" aria-hidden="true" />
          {{ copy.docs }}
          <Icon name="arrowRight" size="sm" aria-hidden="true" />
        </RouterLink>
      </div>
    </section>

    <section class="mt-5 border-t border-gray-200 pt-5 dark:border-dark-700">
      <h4 class="mb-4 text-base font-semibold text-gray-950 dark:text-white">{{ copy.title }}</h4>
      <ol class="public-notice-timeline" role="list">
        <li v-for="notice in notices" :key="notice.id" class="public-notice-item">
          <div class="rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-dark-700 dark:bg-dark-900">
            <h5 class="text-sm font-semibold text-gray-900 dark:text-white">{{ notice.title }}</h5>
            <p class="mt-1 text-sm leading-6 text-gray-600 dark:text-dark-200">{{ notice.body }}</p>
          </div>
        </li>
      </ol>
    </section>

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
  introTitle: '通知',
  introBody: '第一次使用？建议先阅读接入文档，了解如何创建密钥、配置客户端和发送请求。',
  docs: '查看接入文档',
  startTitle: '如何开始使用本站',
  startBody: '登录后，从控制台的「API 密钥」创建专用密钥。请妥善保存，不要把密钥发送到群聊或公开页面。',
  dismissToday: '今日关闭',
  close: '关闭公告',
} : {
  title: 'System announcements',
  introTitle: 'Notice',
  introBody: 'New here? Read the setup guide to learn how to create a key, configure a client, and send your first request.',
  docs: 'Read the setup guide',
  startTitle: 'Getting started',
  startBody: 'Sign in and create a dedicated key from API Keys in the console. Keep the key private and never post it in a group chat or on a public page.',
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
.public-notice-intro {
  @apply flex gap-3 rounded-xl border border-primary-200 bg-primary-50 p-4 dark:border-primary-900 dark:bg-primary-900/20;
}
.public-notice-docs {
  @apply mt-2 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-primary-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 dark:text-primary-200;
}
.public-notice-action { @apply bg-gray-200 text-[#0054cd] hover:bg-gray-300 dark:bg-dark-700 dark:text-[#94c8ff] dark:hover:bg-dark-600; }
.public-notice-today { @apply text-[#006daa] dark:text-[#89caff]; }
.public-notice-timeline {
  @apply ml-1.5 border-l border-primary-200 pl-4 dark:border-primary-800;
}
.public-notice-item {
  @apply relative pb-3 last:pb-0;
}
.public-notice-item::before {
  @apply absolute -left-[1.3rem] top-4 h-2.5 w-2.5 rounded-full border-2 border-white bg-primary-600 dark:border-dark-800 dark:bg-primary-400;
  content: '';
}
</style>
