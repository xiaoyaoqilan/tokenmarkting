<template>
  <div lang="zh-CN" class="resources-shell min-h-screen bg-gray-50 text-slate-950 dark:bg-dark-950 dark:text-white">
    <aside class="resources-rail border-slate-200 bg-white dark:border-dark-800 dark:bg-dark-900">
      <header class="resources-brand flex flex-wrap items-center justify-between gap-2">
        <RouterLink to="/home" class="flex min-w-0 items-center gap-2.5 text-sm font-semibold sm:text-base">
          <img :src="siteLogo || '/logo.svg'" alt="" class="h-8 w-8 shrink-0 rounded-lg" />
          <span class="truncate">{{ siteName }}</span>
        </RouterLink>
        <RouterLink :to="consolePath" class="shrink-0 rounded-lg bg-primary-700 px-3 py-2 text-sm font-semibold text-white hover:bg-primary-800 dark:bg-primary-600 dark:hover:bg-primary-500">
          {{ authStore.isAuthenticated ? '控制台' : '登录' }}
        </RouterLink>
      </header>

      <div class="resources-rail-links flex flex-wrap items-center justify-between gap-2">
        <SiteResourcesNav />
        <button
          type="button"
          class="resources-menu-toggle inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-200 px-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 dark:border-dark-700 dark:text-dark-200 dark:hover:bg-dark-800"
          :aria-expanded="directoryOpen"
          aria-controls="resources-directory"
          @click="directoryOpen = !directoryOpen"
        >
          目录
          <Icon name="chevronDown" size="sm" class="transition-transform" :class="{ 'rotate-180': directoryOpen }" />
        </button>
      </div>

      <nav
        id="resources-directory"
        :class="{ 'resources-directory-open': directoryOpen }"
        aria-label="页面目录"
        class="resources-directory space-y-4 text-sm text-slate-600 dark:text-dark-200"
      >
        <section v-for="group in directoryGroups" :key="group.label">
          <h2 class="px-2.5 py-1.5 text-xs font-semibold text-slate-500 dark:text-dark-400">{{ group.label }}</h2>
          <ul class="space-y-0.5">
            <li v-for="section in group.entries" :key="section.id">
              <a
                :href="'#' + section.id"
                :aria-current="route.hash === '#' + section.id ? 'location' : undefined"
                class="block rounded-lg px-2.5 py-2 font-medium hover:bg-primary-50 hover:text-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 aria-[current=location]:bg-primary-50 aria-[current=location]:text-primary-800 dark:hover:bg-dark-800 dark:hover:text-primary-300 dark:aria-[current=location]:bg-dark-800 dark:aria-[current=location]:text-primary-300"
                @click="directoryOpen = false"
              >{{ section.label }}</a>
            </li>
          </ul>
        </section>
      </nav>
    </aside>

    <main id="resources-main" class="resources-main min-w-0 px-4 py-8 sm:px-8 sm:py-10">
      <article class="mx-auto w-full max-w-3xl space-y-7">
      <template v-if="isDocs">
        <section class="resource-hero space-y-5 rounded-2xl bg-gray-100 px-5 py-7 text-gray-950 dark:bg-dark-800 dark:text-white sm:px-8 sm:py-9">
          <div>
            <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">接入文档</h1>
            <p class="mt-3 max-w-[29rem] text-sm leading-7 text-gray-600 dark:text-dark-200 sm:text-base">
              从创建 API Key 到发送第一条请求，几步接入本站的模型接口。
            </p>
          </div>
          <div class="min-w-0 rounded-xl border border-gray-300/90 bg-white/70 dark:border-dark-600 dark:bg-dark-950/40 px-4 py-3">
            <div class="flex items-center justify-between gap-3">
              <span class="text-sm font-medium text-gray-700 dark:text-dark-200">API 地址</span>
              <button type="button" class="rounded-md px-2 py-1 text-sm font-medium text-primary-800 hover:bg-primary-100 dark:text-primary-200 dark:hover:bg-dark-700" @click="copy(apiBase, 'address')">
                {{ copyState === 'address' ? '已复制' : '复制地址' }}
              </button>
            </div>
            <code class="mt-1 block break-all text-sm text-gray-900 dark:text-white">{{ apiBase }}</code>
          </div>
        </section>

        <section id="quickstart" class="scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-dark-800 dark:bg-dark-900">
          <h2 class="text-xl font-bold">快速开始</h2>
          <ol class="mt-5 space-y-2">
            <li v-for="(step, index) in steps" :key="step.title" class="flex items-start gap-3 rounded-xl bg-slate-50 p-4 dark:bg-dark-800">
              <span class="inline-grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-100 text-xs font-bold text-primary-800 dark:bg-primary-900 dark:text-primary-200">{{ index + 1 }}</span>
              <div class="min-w-0">
                <h3 class="text-sm font-semibold">{{ step.title }}</h3>
                <p class="mt-1 text-sm leading-6 text-slate-600 dark:text-dark-300">{{ step.body }}</p>
              </div>
            </li>
          </ol>
          <RouterLink to="/keys" class="mt-5 inline-flex rounded-lg bg-primary-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-800">
            管理 API Key
          </RouterLink>
        </section>

        <section id="example" class="scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-dark-800 dark:bg-dark-900">
          <h2 class="text-xl font-bold">发送测试请求</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-dark-300">
            在你的终端设置 <code>SUB2API_KEY</code>，再把示例中的 <code>YOUR_MODEL_ID</code> 换成模型列表里列出的 ID。
          </p>
          <div class="mt-4 overflow-hidden rounded-xl bg-slate-950 text-slate-100">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
              <div class="flex gap-1" role="group" aria-label="示例终端">
                <button v-for="shell in shells" :key="shell" type="button" :aria-pressed="selectedShell === shell"
                  :class="selectedShell === shell ? 'bg-white/15 text-white' : 'text-slate-300 hover:text-white'"
                  class="rounded-md px-2.5 py-1.5 text-xs font-medium" @click="selectedShell = shell">{{ shell }}</button>
              </div>
              <button type="button" class="rounded-md px-2.5 py-1.5 text-xs font-medium text-primary-200 hover:bg-white/10" @click="copy(example, 'example')">
                {{ copyState === 'example' ? '已复制' : '复制示例' }}
              </button>
            </div>
            <pre class="overflow-x-auto px-4 py-4 text-xs leading-6 sm:text-sm"><code>{{ example }}</code></pre>
          </div>
        </section>

        <section id="model-groups" class="scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-dark-800 dark:bg-dark-900">
          <h2 class="text-xl font-bold">模型与分组</h2>
          <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-dark-300">
            在 API Keys 页面选择密钥所属分组。用同一把密钥查 <code>GET /v1/models</code>，把返回的精确模型 ID 填入客户端。
            切换客户端时，同时核对分组和接口协议。
          </p>
          <dl class="mt-4 grid gap-3 sm:grid-cols-2">
            <div v-for="endpoint in clientEndpoints" :key="endpoint.client" class="min-w-0 rounded-xl bg-slate-50 p-4 dark:bg-dark-800">
              <dt class="text-sm font-semibold">{{ endpoint.client }}</dt>
              <dd class="mt-1 break-all font-mono text-sm text-primary-700 dark:text-primary-300">{{ endpoint.url }}</dd>
              <dd class="mt-2 text-xs leading-5 text-slate-600 dark:text-dark-300">{{ endpoint.request }}</dd>
            </div>
          </dl>
        </section>

        <section v-for="guide in clientGuides" :id="guide.id" :key="guide.id"
          class="scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-dark-800 dark:bg-dark-900">
          <h2 class="text-xl font-bold">{{ guide.title }}</h2>
          <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-dark-300">{{ guide.intro }}</p>
          <div v-for="(step, index) in guide.steps" :key="step.title" class="mt-6">
            <h3 class="text-sm font-semibold">{{ index + 1 }}. {{ step.title }}</h3>
            <p class="mt-1 text-sm leading-6 text-slate-600 dark:text-dark-300">{{ step.body }}</p>
            <div v-if="step.code" class="mt-3 overflow-hidden rounded-xl bg-slate-950 text-slate-100">
              <div class="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
                <span class="text-xs font-medium text-slate-300">{{ step.language }}</span>
                <button type="button" class="rounded-md px-2 py-1 text-xs font-medium text-primary-200 hover:bg-white/10"
                  @click="copy(step.code, guide.id + '-' + index)">
                  {{ copyState === guide.id + '-' + index ? '已复制' : '复制命令' }}
                </button>
              </div>
              <pre class="overflow-x-auto px-4 py-3 text-xs leading-6 sm:text-sm"><code>{{ step.code }}</code></pre>
            </div>
          </div>
          <p class="mt-5 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600 dark:border-dark-800 dark:text-dark-300">
            {{ guide.note }}
          </p>
          <a :href="guide.reference" target="_blank" rel="noopener noreferrer"
            class="mt-2 inline-flex text-sm font-semibold text-primary-700 hover:underline dark:text-primary-300">
            {{ guide.referenceLabel }} ↗
          </a>
        </section>

        <section id="errors" class="scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-dark-800 dark:bg-dark-900">
          <h2 class="text-xl font-bold">常见问题</h2>
          <dl class="mt-3 divide-y divide-slate-100 dark:divide-dark-800">
            <div v-for="error in errors" :key="error.code" class="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-3 py-3 text-sm">
              <dt class="font-mono font-semibold text-primary-700 dark:text-primary-300">{{ error.code }}</dt>
              <dd class="leading-6 text-slate-600 dark:text-dark-300">{{ error.help }}</dd>
            </div>
          </dl>
          <a v-if="externalDocs" :href="externalDocs" target="_blank" rel="noopener noreferrer" class="mt-3 inline-block text-sm font-medium text-primary-700 hover:underline dark:text-primary-300">
            查看补充文档 ↗
          </a>
        </section>
      </template>

      <template v-else>
        <section id="overview" class="resource-hero scroll-mt-8 rounded-2xl bg-gray-100 px-6 py-10 text-gray-950 dark:bg-dark-800 dark:text-white sm:px-9 sm:py-14">
          <h1 class="text-3xl font-bold tracking-tight sm:text-4xl">关于 {{ siteName }}</h1>
          <p class="mt-4 max-w-xl text-base leading-8 text-emerald-50/85">
            本站基于 Sub2API，提供统一的模型 API 入口。你可以在控制台创建密钥、查看用量，并将可用模型接入自己的工具或应用。
          </p>
        </section>
        <section id="features" aria-label="站点功能" class="scroll-mt-8 space-y-4">
          <section v-for="item in aboutCards" :key="item.title" class="rounded-2xl border border-slate-200 bg-white p-6 dark:border-dark-800 dark:bg-dark-900">
            <Icon :name="item.icon" size="md" class="text-primary-700 dark:text-primary-300" />
            <h2 class="mt-3 text-lg font-semibold">{{ item.title }}</h2>
            <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-dark-300">{{ item.body }}</p>
            <RouterLink :to="item.to" class="mt-4 inline-flex text-sm font-semibold text-primary-700 hover:underline dark:text-primary-300">{{ item.link }}</RouterLink>
          </section>
        </section>
      </template>
      <p v-if="copyState === 'failed'" role="status" class="mt-4 text-sm text-red-700 dark:text-red-300">浏览器未允许访问剪贴板，可以选中文字后手动复制。</p>
      </article>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Icon from '@/components/icons/Icon.vue'
import SiteResourcesNav from '@/components/layout/SiteResourcesNav.vue'
import { useAppStore, useAuthStore } from '@/stores'
import { sanitizeUrl } from '@/utils/url'

const appStore = useAppStore()
const authStore = useAuthStore()
const route = useRoute()
const isDocs = computed(() => route.name === 'SiteDocs')
const siteName = computed(() => appStore.siteName || 'Sub2API')
const siteLogo = computed(() => sanitizeUrl(appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }))
const externalDocs = computed(() => sanitizeUrl(appStore.docUrl || ''))
const consolePath = computed(() => !authStore.isAuthenticated ? '/login' : authStore.isAdmin ? '/admin/dashboard' : '/dashboard')
const siteOrigin = window.location.origin
const apiBase = siteOrigin + '/v1'
const shells = ['PowerShell', 'macOS / Linux'] as const
const selectedShell = ref<(typeof shells)[number]>('PowerShell')
const copyState = ref<string | null>(null)

const directoryOpen = ref(false)
const docGroups = [
  { label: '开始使用', entries: [
    { id: 'quickstart', label: '快速开始' },
    { id: 'example', label: '请求示例' },
    { id: 'model-groups', label: '模型与分组' },
  ] },
  { label: '客户端', entries: [
    { id: 'claude-code-windows', label: 'Claude Code（Windows）' },
    { id: 'codex', label: 'Codex 配置' },
  ] },
  { label: '帮助', entries: [{ id: 'errors', label: '常见问题' }] },
]
const aboutGroups = [
  { label: '关于本站', entries: [
    { id: 'overview', label: '站点概览' },
    { id: 'features', label: '站点功能' },
  ] },
]
const directoryGroups = computed(() => isDocs.value ? docGroups : aboutGroups)

watch(isDocs, () => { directoryOpen.value = false })
const steps = [
  { title: '创建密钥', body: '登录后打开 API Keys，创建并保存一个可用分组的密钥。' },
  { title: '复制 API 地址', body: '在客户端填本站的 API 地址，接口风格选择 OpenAI 兼容。' },
  { title: '选择模型', body: '先读取可用模型列表，再用返回的模型 ID 发起测试请求。' },
]
const errors = [
  { code: '401', help: '检查是否送出了正确的 API Key，以及密钥是否还有效。' },
  { code: '403', help: '检查密钥所属分组、模型权限和设置的 IP 限制。' },
  { code: '429', help: '检查请求频率和并发限制，稍后再试。' },
  { code: '503', help: '所选分组可能没有可用渠道。换一个可用模型，或联系站点管理员。' },
]
const aboutCards = [
  { title: '接入你的工具', body: '通过 OpenAI 兼容接口连接客户端或应用。可用模型与接口取决于管理员配置的渠道和你的密钥分组。', icon: 'terminal' as const, to: '/docs', link: '查看接入文档' },
  { title: '管理密钥与用量', body: '为不同应用创建独立密钥，在控制台查看请求用量。密钥泄露后应及时停用并重新创建。', icon: 'infoCircle' as const, to: '/usage', link: '查看用量记录' },
]

const clientEndpoints = [
  { client: 'Codex / OpenAI 兼容客户端', url: apiBase, request: 'Codex 使用 Responses 接口。兼容聊天客户端可按分组使用 Chat Completions。' },
  { client: 'Claude Code / Anthropic 兼容客户端', url: siteOrigin, request: 'Claude Code 的 Base URL 填站点根地址，客户端会请求 /v1/messages。' },
]

const readKey = [
  '$key = Read-Host "输入本站 API Key" -AsSecureString',
  '$token = [System.Net.NetworkCredential]::new("", $key).Password',
]
const clientGuides = [
  {
    id: 'claude-code-windows',
    title: 'Claude Code（Windows）',
    intro: '先准备一把能访问 Anthropic 兼容分组的本站密钥，再在 PowerShell 中安装并配置客户端。',
    steps: [
      {
        title: '安装并检查版本',
        body: '使用 WinGet 安装。安装完成后重新打开 PowerShell 检查版本。',
        language: 'PowerShell', code: 'winget install Anthropic.ClaudeCode\nclaude --version',
      },
      {
        title: '启动一个测试会话',
        body: '把模型占位符换成你的分组可用的 Claude 模型 ID。密钥只在当前 PowerShell 会话中使用。',
        language: 'PowerShell',
        code: [
          ...readKey,
          '$env:ANTHROPIC_BASE_URL = "' + siteOrigin + '"',
          '$env:ANTHROPIC_AUTH_TOKEN = $token',
          'Remove-Variable key, token',
          'claude --model "YOUR_CLAUDE_MODEL_ID"',
        ].join('\n'),
      },
    ],
    note: '首次连接可以发送「只回复 OK」。遇到 401，确认使用的是本站密钥；模型不可用时，检查密钥分组和模型 ID。',
    reference: 'https://code.claude.com/docs/en/setup',
    referenceLabel: 'Claude Code 官方安装指南（含 macOS / Linux）',
  },
  {
    id: 'codex',
    title: 'Codex 配置',
    intro: '使用能调用 /v1/responses 的分组。把可用模型 ID 写进配置，用环境变量提供本站密钥。',
    steps: [
      {
        title: '添加一个模型提供方',
        body: '将下列字段合并到 ~/.codex/config.toml。开头两项放在顶层，保留你自己的项目和权限设置。',
        language: 'TOML',
        code: [
          'model = "YOUR_MODEL_ID"',
          'model_provider = "sub2api"',
          '',
          '[model_providers.sub2api]',
          'name = "Sub2API"',
          'base_url = "' + apiBase + '"',
          'env_key = "SUB2API_KEY"',
          'wire_api = "responses"',
        ].join('\n'),
      },
      {
        title: '设置密钥并启动',
        body: '在打开 Codex 的同一个 PowerShell 窗口设置密钥。',
        language: 'PowerShell',
        code: [...readKey, '$env:SUB2API_KEY = $token', 'Remove-Variable key, token', 'codex --version', 'codex'].join('\n'),
      },
      {
        title: '核对长上下文上限',
        body: '1M 上下文由实际模型和上游共同决定。Codex 的 model_catalog_json 与压缩阈值只调整客户端行为。先确认所选分组和模型的上限，再配置与实测一致的目录。',
      },
    ],
    note: '遇到 401，先核对 SUB2API_KEY；遇到 model_not_found，重新从该密钥的模型列表选择模型。',
    reference: 'https://developers.openai.com/codex/config-reference',
    referenceLabel: 'Codex 官方配置参考',
  },
]

const example = computed(() => selectedShell.value === 'PowerShell'
  ? [
    '$base = "' + apiBase + '"',
    '$headers = @{ Authorization = "Bearer $env:SUB2API_KEY" }',
    'Invoke-RestMethod "$base/models" -Headers $headers',
    '',
    '$body = @{',
    '  model = "YOUR_MODEL_ID"',
    '  messages = @(@{ role = "user"; content = "Hello" })',
    '} | ConvertTo-Json -Depth 4',
    'Invoke-RestMethod "$base/chat/completions" -Method Post -Headers $headers -ContentType "application/json" -Body $body',
  ].join('\n')
  : [
    'API_BASE="' + apiBase + '"',
    'curl -fsS "$API_BASE/models" -H "Authorization: Bearer $SUB2API_KEY"',
    '',
    'curl -fsS "$API_BASE/chat/completions" \\',
    '  -H "Authorization: Bearer $SUB2API_KEY" \\',
    '  -H "Content-Type: application/json" \\',
    '  -d \'{"model":"YOUR_MODEL_ID","messages":[{"role":"user","content":"Hello"}]}\'',
  ].join('\n'))

async function copy(value: string, target: string) {
  try {
    await navigator.clipboard.writeText(value)
    copyState.value = target
  } catch {
    copyState.value = 'failed'
  }
}

onMounted(() => {
  void appStore.fetchPublicSettings()
})
</script>

<style scoped>
.resources-rail {
  border-bottom-width: 1px;
  padding: 0.75rem 1rem;
}

.resources-brand {
  min-height: 2.5rem;
}

.resources-rail-links {
  margin-top: 0.5rem;
}

.resources-directory {
  display: none;
  margin-top: 0.75rem;
}

.resources-directory-open {
  display: block;
}

@media (min-width: 981px) {
  .resources-shell {
    display: grid;
    grid-template-columns: 290px minmax(0, 1fr);
    align-items: start;
  }

  .resources-rail {
    position: sticky;
    top: 0;
    height: 100vh;
    height: 100dvh;
    overflow-y: auto;
    border-bottom-width: 0;
    border-right-width: 1px;
    padding: 1.25rem;
  }

  .resources-rail-links {
    margin-top: 1rem;
  }

  .resources-directory {
    display: block;
    margin-top: 1.25rem;
  }

  .resources-menu-toggle {
    display: none;
  }
}

.resource-hero {
  background-image: var(--site-warm-wash);
}
</style>
