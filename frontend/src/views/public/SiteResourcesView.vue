<template>
  <div :lang="isDocs || isChinese ? 'zh-CN' : 'en'" class="resources-shell min-h-screen bg-gray-50 text-slate-950 dark:bg-dark-950 dark:text-white" :class="isDocs ? 'docs-workbench' : 'about-edition'">
    <aside v-if="isDocs" class="resources-rail docs-rail">
      <header class="resources-brand flex flex-wrap items-center justify-between gap-2">
        <RouterLink to="/home" class="flex min-w-0 items-center gap-2.5 text-sm font-semibold sm:text-base">
          <img :src="siteLogo || '/logo.svg'" alt="" class="h-8 w-8 shrink-0 rounded-lg" />
          <span class="truncate">{{ siteName }}</span>
        </RouterLink>
        <RouterLink :to="consolePath" class="resource-primary shrink-0">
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
        data-docs-directory
        :class="{ 'resources-directory-open': directoryOpen }"
        aria-label="页面目录"
        class="resources-directory space-y-4 text-sm text-slate-600 dark:text-dark-200"
      >
        <section v-for="group in directoryGroups" :key="group.label">
          <h2 class="px-2.5 py-1.5 text-xs font-semibold text-slate-500 dark:text-dark-400">{{ group.label }}</h2>
          <ul class="space-y-0.5">
            <li v-for="section in group.entries" :key="section.id">
              <RouterLink
                :to="{ path: route.path, hash: '#' + section.id }"
                :aria-current="route.hash === '#' + section.id ? 'location' : undefined"
                class="block rounded-lg px-2.5 py-2 font-medium hover:bg-primary-50 hover:text-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-600 aria-[current=location]:bg-primary-50 aria-[current=location]:text-primary-800 dark:hover:bg-dark-800 dark:hover:text-primary-300 dark:aria-[current=location]:bg-dark-800 dark:aria-[current=location]:text-primary-300"
                @click="directoryOpen = false"
              >{{ section.label }}</RouterLink>
            </li>
          </ul>
        </section>
      </nav>
    </aside>
    <header v-else class="about-chrome">
      <RouterLink to="/home" class="about-wordmark">
        <img :src="siteLogo || '/logo.svg'" alt="" class="h-8 w-8 shrink-0 rounded-lg" />
        <span class="truncate">{{ siteName }}</span>
      </RouterLink>
      <div class="flex flex-wrap items-center justify-end gap-2">
        <SiteResourcesNav compact />
        <RouterLink :to="consolePath" class="resource-primary">
          {{ authStore.isAuthenticated ? t('home.dashboard') : t('home.login') }}
        </RouterLink>
      </div>
    </header>

    <main id="resources-main" class="resources-main min-w-0 px-4 py-8 sm:px-8 sm:py-10">
      <article class="mx-auto w-full" :class="isDocs ? 'docs-article max-w-4xl' : 'about-article max-w-5xl'">
      <template v-if="isDocs">
        <section class="docs-masthead" aria-labelledby="docs-title">
          <p class="docs-eyebrow"><Icon name="book" size="sm" aria-hidden="true" /> 开发者文档</p>
          <h1 id="docs-title">接入文档</h1>
          <p>选择你正在用的工具，或从创建密钥开始，发出第一条请求。</p>
        </section>

        <section class="docs-tool-section" aria-labelledby="docs-tool-heading">
          <h2 id="docs-tool-heading">你想接入什么？</h2>
          <nav class="docs-tool-grid" aria-label="按工具选择教程">
            <RouterLink v-for="item in quickGuides" :key="item.id" :to="{ path: '/docs', hash: '#' + item.id }" class="docs-tool-link">
              <span class="docs-tool-icon"><Icon :name="item.icon" size="md" aria-hidden="true" /></span>
              <span class="docs-tool-copy">
                <span>{{ item.title }}</span><small>{{ item.summary }}</small>
              </span>
              <Icon name="arrowRight" size="sm" class="docs-tool-arrow" aria-hidden="true" />
            </RouterLink>
          </nav>
        </section>

        <section class="docs-endpoint" aria-label="API 地址">
          <div class="min-w-0">
            <h2>API 地址</h2>
            <code>{{ apiBase }}</code>
          </div>
          <DaylightCopyButton :value="apiBase" label="复制地址" />
        </section>

        <section id="quickstart" class="docs-reading-section scroll-mt-8">
          <h2 class="text-xl font-semibold">第一次接入？</h2>
          <ol class="docs-step-list">
            <li v-for="(step, index) in steps" :key="step.title">
              <span class="docs-step-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
              <div class="min-w-0">
                <h3 class="text-sm font-semibold">{{ step.title }}</h3>
                <p class="mt-1 text-sm leading-6 text-slate-600 dark:text-dark-300">{{ step.body }}</p>
              </div>
            </li>
          </ol>
          <div class="mt-5 flex flex-wrap items-center gap-3">
            <RouterLink to="/keys" class="resource-primary">
              {{ authStore.isAuthenticated ? '创建或管理密钥' : '登录后创建密钥' }}
            </RouterLink>
            <RouterLink :to="{ path: '/docs', hash: '#example' }" class="resource-next">
              已有密钥，去看请求示例 <Icon name="arrowRight" size="sm" aria-hidden="true" />
            </RouterLink>
          </div>
        </section>

        <section id="example" class="docs-reading-section scroll-mt-8">
          <h2 class="text-xl font-bold">发送测试请求</h2>
          <p class="mt-2 text-sm leading-6 text-slate-600 dark:text-dark-300">
            在你的终端设置 <code>SUB2API_KEY</code>，再把示例中的 <code>YOUR_MODEL_ID</code> 换成模型列表里列出的 ID。
          </p>
          <div class="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-800 dark:border-dark-700 dark:bg-dark-950 dark:text-dark-100">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-dark-700 px-3 py-2">
              <div class="flex gap-1" role="group" aria-label="示例终端">
                <button v-for="shell in shells" :key="shell" type="button" :aria-pressed="selectedShell === shell"
                  :class="selectedShell === shell ? 'text-primary-800 ring-1 ring-primary-200 dark:bg-white/15 dark:text-white dark:ring-dark-700' : 'text-slate-600 hover:text-primary-800 dark:text-dark-300 dark:hover:text-white'"
                  class="rounded-md px-2.5 py-1.5 text-xs font-medium" @click="selectedShell = shell">{{ shell }}</button>
              </div>
              <DaylightCopyButton :value="example" label="复制示例" contrast />
            </div>
            <pre class="overflow-x-auto px-4 py-4 text-xs leading-6 sm:text-sm"><code>{{ example }}</code></pre>
          </div>
        </section>

        <section id="model-groups" class="docs-reading-section scroll-mt-8">
          <h2 class="text-xl font-bold">模型与分组</h2>
          <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-dark-300">
            在 API Keys 页面选择密钥所属分组。用同一把密钥查 <code>GET /v1/models</code>，把返回的精确模型 ID 填入客户端。
            切换客户端时，同时核对分组和接口协议。
          </p>
          <dl class="mt-4 grid gap-3 sm:grid-cols-2">
            <div v-for="endpoint in clientEndpoints" :key="endpoint.client" class="min-w-0 rounded-xl bg-white border border-slate-200 dark:border-dark-700 p-4 dark:bg-dark-800">
              <dt class="text-sm font-semibold">{{ endpoint.client }}</dt>
              <dd class="mt-1 break-all font-mono text-sm text-primary-700 dark:text-primary-300">{{ endpoint.url }}</dd>
              <dd class="mt-2 text-xs leading-5 text-slate-600 dark:text-dark-300">{{ endpoint.request }}</dd>
            </div>
          </dl>
        </section>

        <section v-for="guide in clientGuides" :id="guide.id" :key="guide.id"
          class="docs-reading-section scroll-mt-8">
          <h2 class="text-xl font-bold">{{ guide.title }}</h2>
          <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-dark-300">{{ guide.intro }}</p>
          <div v-for="(step, index) in guide.steps" :key="step.title" class="mt-6">
            <h3 class="text-sm font-semibold">{{ index + 1 }}. {{ step.title }}</h3>
            <p class="mt-1 text-sm leading-6 text-slate-600 dark:text-dark-300">{{ step.body }}</p>
            <div v-if="step.code" class="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-800 dark:border-dark-700 dark:bg-dark-950 dark:text-dark-100">
              <div class="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-dark-700 px-4 py-2">
                <span class="text-xs font-medium text-slate-600 dark:text-dark-300">{{ step.language }}</span>
                <DaylightCopyButton :value="step.code" label="复制命令" contrast />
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

        <section id="errors" class="docs-reading-section scroll-mt-8">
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
        <section id="overview" class="about-letter scroll-mt-8">
          <div>
            <p class="about-kicker">{{ aboutCopy.kicker }} <span aria-hidden="true">/</span> {{ siteName }}</p>
            <h1>{{ aboutCopy.title }}</h1>
            <p class="about-lead">{{ aboutCopy.lead }}</p>
            <RouterLink to="/docs" class="resource-primary mt-5">
              {{ aboutCopy.docs }} <Icon name="arrowRight" size="sm" class="ml-1.5" aria-hidden="true" />
            </RouterLink>
          </div>
          <aside class="about-sidebar" :aria-label="aboutCopy.scope">
            <span class="about-sidebar-label">{{ aboutCopy.scope }}</span>
            <p>{{ aboutCopy.detail }}</p>
          </aside>
        </section>

        <section id="features" class="about-index scroll-mt-8" :aria-label="aboutCopy.features">
          <h2>{{ aboutCopy.features }}</h2>
          <section v-for="(item, index) in aboutCards" :key="item.title" class="about-row">
            <span class="about-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.body }}</p>
            </div>
            <RouterLink :to="item.to" class="resource-next">
              {{ item.link }} <Icon name="arrowRight" size="sm" aria-hidden="true" />
            </RouterLink>
          </section>
        </section>
      </template>
      </article>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import Icon from '@/components/icons/Icon.vue'
import SiteResourcesNav from '@/components/layout/SiteResourcesNav.vue'
import DaylightCopyButton from '@/components/common/DaylightCopyButton.vue'
import { useAppStore, useAuthStore } from '@/stores'
import { sanitizeUrl } from '@/utils/url'

const appStore = useAppStore()
const authStore = useAuthStore()
const route = useRoute()
const isDocs = computed(() => route.name === 'SiteDocs')
const { t, locale } = useI18n()
const isChinese = computed(() => locale.value.startsWith('zh'))
const siteName = computed(() => appStore.siteName || 'Sub2API')
const siteLogo = computed(() => sanitizeUrl(appStore.siteLogo || '', { allowRelative: true, allowDataUrl: true }))
const externalDocs = computed(() => sanitizeUrl(appStore.docUrl || ''))
const consolePath = computed(() => !authStore.isAuthenticated ? '/login' : authStore.isAdmin ? '/admin/dashboard' : '/dashboard')
const siteOrigin = window.location.origin
const apiBase = siteOrigin + '/v1'
const shells = ['PowerShell', 'macOS / Linux'] as const
const selectedShell = ref<(typeof shells)[number]>('PowerShell')
const quickGuides = [
  { id: 'codex', title: 'Codex', summary: '设置接口地址与密钥', icon: 'terminal' as const },
  { id: 'claude-code-windows', title: 'Claude Code', summary: 'Windows 安装与配置', icon: 'sparkles' as const },
  { id: 'example', title: '直接调用 API', summary: '从可复制的请求示例开始', icon: 'link' as const },
]

const directoryOpen = ref(false)
const docGroups = [
  { label: '开始使用', entries: [
    { id: 'quickstart', label: '第一次接入' },
    { id: 'example', label: '请求示例' },
    { id: 'model-groups', label: '模型与分组' },
  ] },
  { label: '客户端', entries: [
    { id: 'claude-code-windows', label: 'Claude Code（Windows）' },
    { id: 'codex', label: 'Codex 配置' },
  ] },
  { label: '帮助', entries: [{ id: 'errors', label: '常见问题' }] },
]
const directoryGroups = docGroups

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
const aboutCopy = computed(() => isChinese.value ? {
  kicker: '关于本站',
  title: '让 AI 工具更容易接入。',
  lead: '本站基于 Sub2API，把模型接口、密钥和用量放在一个地方。你可以从熟悉的工具开始，不用先研究整个后台。',
  docs: '阅读接入文档',
  scope: '开始前',
  detail: '实际可用的模型与接口，以你的账户分组和站点配置为准。',
  features: '在这里，你可以做什么',
} : {
  kicker: 'About',
  title: 'A simpler way to connect your AI tools.',
  lead: 'This site uses Sub2API to bring model endpoints, API keys, and usage into one place. Start with a tool you already know.',
  docs: 'Read the setup guide',
  scope: 'Before you start',
  detail: 'Available models and endpoints depend on your account group and the site configuration.',
  features: 'What you can do here',
})
const aboutCards = computed(() => isChinese.value ? [
  { title: '接入你的工具', body: '先查看 Codex、Claude Code 或 HTTP API 的教程，再按账户分组选择可用模型。', to: '/docs', link: '查看教程' },
  { title: '管理密钥和用量', body: '为不同应用创建独立密钥，用量可以在控制台查看。密钥泄露后应及时停用并重新创建。', to: '/usage', link: '查看用量' },
] : [
  { title: 'Connect your tools', body: 'Follow the Codex, Claude Code, or HTTP API guide, then select a model available to your group.', to: '/docs', link: 'Browse guides' },
  { title: 'Manage keys and usage', body: 'Use separate keys for different apps and review usage in the console. Revoke and replace any key that was exposed.', to: '/usage', link: 'Review usage' },
])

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

onMounted(() => {
  void appStore.fetchPublicSettings()
})
</script>

<style scoped>
.resources-shell { background-image: var(--site-daylight-canvas); }
/* White is exclusive to the documentation route; About retains its previous surface. */
:global(html:not(.dark) .resources-shell:not(.about-edition)) {
  background: #fff;
  --site-daylight-panel: #fff;
  --site-sage-card: #fff;
  --site-sage-surface: #fff;
}
.resources-rail {
  border-bottom-width: 1px;
  border-color: var(--site-sage-outline);
  background: var(--site-sage-card);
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
  .resources-shell:not(.about-edition) {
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
  border: 1px solid var(--site-sage-outline);
  background: var(--site-daylight-panel);
  color: var(--site-sage-ink);
}
.resource-eyebrow {
  @apply inline-flex min-h-7 items-center gap-1.5 rounded-full px-3 text-xs font-medium;
  background: var(--site-sage-card);
  color: var(--site-sage-heading);
}
.resource-primary {
  @apply inline-flex min-h-10 items-center justify-center rounded-full bg-primary-700 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700;
}
.resource-next {
  @apply inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-700;
  color: var(--site-sage-heading);
}
.resource-shortcuts { @apply grid gap-2 sm:grid-cols-3; }
.resource-shortcut {
  @apply flex min-h-11 items-center gap-2 rounded-[1.15rem] border px-2.5 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-700;
  color: var(--site-sage-ink);
  background: var(--site-sage-card);
  border-color: var(--site-sage-outline);
}
.resource-shortcut:hover { border-color: var(--site-sage-heading); }
.resource-shortcut-icon {
  @apply grid h-7 w-7 shrink-0 place-items-center rounded-xl;
  background: var(--site-sage-surface);
  color: var(--site-sage-heading);
}
.about-chrome { @apply mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-8; }
.about-wordmark { @apply flex min-w-0 items-center gap-2.5 text-sm font-semibold sm:text-base; }
.about-letter {
  @apply grid items-end gap-6 rounded-[1.9rem] px-5 py-9 sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-12;
  background: var(--site-daylight-panel);
  color: var(--site-sage-ink);
}
.about-kicker { @apply text-xs font-semibold tracking-wide; color: var(--site-sage-heading); }
.about-kicker span { @apply mx-1 opacity-50; }
.about-letter h1 { @apply mt-4 max-w-[20ch] text-[clamp(2rem,5vw,3.4rem)] font-semibold leading-tight tracking-tight; text-wrap: balance; }
.about-lead { @apply mt-4 max-w-xl text-sm leading-relaxed sm:text-base; color: var(--site-sage-muted); }
.about-sidebar {
  @apply max-w-sm border-l pl-4;
  border-color: var(--site-sage-outline);
  color: var(--site-sage-muted);
}
.about-sidebar-label { @apply text-sm font-semibold; color: var(--site-sage-heading); }
.about-sidebar p { @apply mt-2 text-sm leading-relaxed; }
.about-index { @apply mx-auto mt-8 max-w-4xl px-1 sm:mt-11 sm:px-5; }
.about-index h2 { @apply mb-3 text-lg font-semibold tracking-tight sm:text-xl; }
.about-row {
  @apply grid grid-cols-[2.1rem_minmax(0,1fr)] items-start gap-x-3 gap-y-2 border-t px-0 py-4 sm:grid-cols-[2.55rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-4;
  border-color: var(--site-sage-outline);
}
.about-row h3 { @apply text-sm font-semibold sm:text-base; }
.about-row p { @apply mt-1 text-sm leading-relaxed; color: var(--site-sage-muted); }
.about-row .resource-next { @apply col-start-2 justify-self-start px-0 sm:col-start-3 sm:px-3; }
.about-number {
  @apply grid h-8 w-8 place-items-center rounded-xl font-mono text-xs tabular-nums;
  background: var(--site-sage-surface);
  color: var(--site-sage-heading);
}
/* Documentation workbench – scoped to /docs. */
.docs-article { padding-bottom: 3rem; }
.docs-masthead { @apply pb-7 pt-2 sm:pb-9 sm:pt-4; }
.docs-eyebrow { @apply inline-flex items-center gap-1.5 text-xs font-semibold; color: var(--site-sage-heading); }
.docs-masthead h1 { @apply mt-2 text-[clamp(2.1rem,5vw,3.4rem)] font-semibold leading-tight tracking-tight; color: var(--site-sage-ink); }
.docs-masthead > p:last-child { @apply mt-3 max-w-xl text-sm leading-relaxed sm:text-base; color: var(--site-sage-muted); }
.docs-tool-section h2 { @apply mb-3 text-base font-semibold; color: var(--site-sage-ink); }
.docs-tool-grid { @apply grid gap-2.5; }
.docs-tool-link {
  @apply flex min-h-[4.4rem] min-w-0 items-center gap-2.5 rounded-[1.15rem] border px-3 py-3 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-700;
  border-color: var(--site-sage-outline);
  background: var(--site-sage-card);
  color: var(--site-sage-ink);
}
.docs-tool-link:hover { border-color: var(--site-sage-heading); box-shadow: var(--site-card-shadow); }
.docs-tool-icon {
  @apply grid h-8 w-8 shrink-0 place-items-center rounded-lg border;
  border-color: var(--site-sage-outline);
  color: var(--site-sage-heading);
}
.docs-tool-copy { @apply min-w-0 flex-1 font-semibold; }
.docs-tool-copy small { @apply mt-1 block text-xs font-normal leading-snug; color: var(--site-sage-muted); }
.docs-tool-arrow { @apply shrink-0; color: var(--site-sage-heading); }
.docs-endpoint {
  @apply mb-7 mt-5 flex min-w-0 flex-wrap items-center justify-between gap-x-5 gap-y-2 rounded-xl border px-4 py-3;
  background: var(--site-sage-card);
  border-color: var(--site-sage-outline);
}
.docs-endpoint h2 { @apply text-xs font-semibold; color: var(--site-sage-muted); }
.docs-endpoint code { @apply mt-1 block break-all text-sm; color: var(--site-sage-ink); }
.docs-reading-section {
  @apply mt-7 border-t pb-2 pt-6 sm:mt-8 sm:pt-7;
  border-color: var(--site-sage-outline);
}
.docs-step-list { @apply mt-3; }
.docs-step-list li { @apply flex gap-3 border-b py-3 last:border-b-0; border-color: var(--site-sage-outline); }
.docs-step-number {
  @apply grid h-7 w-8 shrink-0 place-items-center rounded-lg border font-mono text-xs font-semibold;
  color: var(--site-sage-heading);
  border-color: var(--site-sage-outline);
}
@media (min-width: 980px) { .docs-workbench.resources-shell { grid-template-columns: 240px minmax(0, 1fr); } }
@media (min-width: 880px) and (max-width: 980px) {
  .docs-workbench.resources-shell { display: grid; grid-template-columns: 200px minmax(0, 1fr); align-items: start; }
  .docs-workbench .docs-rail { position: sticky; top: 0; height: 100dvh; overflow-y: auto; border-right-width: 1px; border-bottom-width: 0; }
  .docs-workbench .resources-directory { display: block; margin-top: 1.15rem; }
  .docs-workbench .resources-menu-toggle { display: none; }
}
.docs-tool-section { container-type: inline-size; }
@container (min-width: 35rem) { .docs-tool-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 879px) {
  .docs-rail { position: sticky; top: 0; z-index: 20; }
  .docs-rail .resources-directory { max-height: min(48vh, 23rem); overflow-y: auto; }
  .docs-workbench .docs-reading-section { scroll-margin-top: 8.25rem; }
}
</style>
