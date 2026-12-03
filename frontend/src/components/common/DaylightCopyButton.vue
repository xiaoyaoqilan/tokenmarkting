<template>
  <span class="daylight-copy" :class="{ 'daylight-copy-contrast': contrast }">
    <button
      type="button"
      class="daylight-copy-action"
      :class="{ 'daylight-copy-done': state === 'done' }"
      :disabled="state === 'pending'"
      @click="copyValue"
    >
      <Icon :name="state === 'done' ? 'check' : 'copy'" size="sm" aria-hidden="true" />
      {{ state === 'done' ? '已复制' : label }}
    </button>
    <span class="sr-only" role="status">{{ state === 'done' ? '已复制到剪贴板' : '' }}</span>
    <span v-if="state === 'failed'" class="daylight-copy-error" role="status">复制未成功，可手动选中文字。</span>
  </span>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import Icon from '@/components/icons/Icon.vue'

const props = defineProps<{ value: string; label: string; contrast?: boolean }>()
const state = ref<'idle' | 'pending' | 'done' | 'failed'>('idle')
let request = 0

watch(() => props.value, () => {
  request++
  state.value = 'idle'
}, { flush: 'sync' })

async function copyValue() {
  const value = props.value
  const id = ++request
  state.value = 'pending'
  try {
    await navigator.clipboard.writeText(value)
    if (id === request) state.value = 'done'
  } catch {
    if (id === request) state.value = 'failed'
  }
}
</script>

<style scoped>
.daylight-copy { @apply inline-flex flex-wrap items-center gap-2; }
.daylight-copy-action {
  @apply inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700;
  color: var(--site-sage-heading);
  background: var(--site-sage-surface);
}
.daylight-copy-action:hover { @apply bg-primary-200 dark:bg-primary-900; }
.daylight-copy-done { @apply bg-primary-700 text-white dark:bg-primary-800; }
.daylight-copy-done:hover { @apply bg-primary-800 dark:bg-primary-900; }
.daylight-copy-contrast .daylight-copy-action { @apply border border-primary-200 bg-white text-primary-800 hover:border-primary-500 dark:border-dark-700 dark:bg-white/10 dark:text-primary-200 dark:hover:bg-white/20; }
.daylight-copy-contrast .daylight-copy-done { @apply border-primary-800 bg-primary-800 text-white hover:bg-primary-700 dark:border-primary-700; }
.daylight-copy-error { @apply text-xs text-red-700 dark:text-red-200; }
.daylight-copy-contrast .daylight-copy-error { @apply text-red-700 dark:text-red-200; }
</style>
