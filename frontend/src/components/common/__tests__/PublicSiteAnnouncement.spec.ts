import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { enableAutoUnmount, flushPromises, mount, RouterLinkStub } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import PublicSiteAnnouncement from '../PublicSiteAnnouncement.vue'

enableAutoUnmount(afterEach)
beforeEach(() => {
  window.sessionStorage.clear()
  window.localStorage.clear()
  vi.setSystemTime(new Date(2026, 11, 2, 12))
})
afterEach(() => {
  vi.useRealTimers()
})

function mountNotice(autoOpen = false) {
  return mount(PublicSiteAnnouncement, {
    props: { autoOpen },
    global: {
      plugins: [createI18n({ legacy: false, locale: 'zh-CN', messages: {} })],
      stubs: { Teleport: true, RouterLink: RouterLinkStub },
    },
  })
}

describe('Public site announcements', () => {
  it('opens manually and shows only public guidance, with an internal docs link', async () => {
    const wrapper = mountNotice()
    expect(wrapper.find('[role=dialog]').exists()).toBe(false)
    await wrapper.get('button[aria-haspopup=dialog]').trigger('click')
    expect(wrapper.get('[role=dialog]').text()).toContain('工具连不上怎么办？')
    expect(wrapper.findComponent(RouterLinkStub).props('to')).toBe('/docs')
    expect(wrapper.get('[role=dialog]').text()).not.toContain('Telegram')
    expect(wrapper.get('[role=dialog]').text()).not.toContain('售后')
  })

  it('shows once automatically; normal close suppresses route remounts in this tab', async () => {
    const notice = mountNotice(true)
    await flushPromises()
    expect(notice.find('[role=dialog]').exists()).toBe(true)
    await notice.findAll('.modal-footer button').find((button) => button.text() === '关闭公告')!.trigger('click')
    expect(notice.find('[role=dialog]').exists()).toBe(false)
    notice.unmount()

    const remounted = mountNotice(true)
    await flushPromises()
    expect(remounted.find('[role=dialog]').exists()).toBe(false)
    await remounted.get('button[aria-haspopup=dialog]').trigger('click')
    expect(remounted.find('[role=dialog]').exists()).toBe(true)
  })

  it('suppresses automatic display for the local calendar day, not tomorrow', async () => {
    const notice = mountNotice(true)
    await flushPromises()
    await notice.findAll('.modal-footer button').find((button) => button.text() === '今日关闭')!.trigger('click')
    notice.unmount()

    const sameDay = mountNotice(true)
    await flushPromises()
    expect(sameDay.find('[role=dialog]').exists()).toBe(false)
    sameDay.unmount()

    vi.setSystemTime(new Date(2026, 11, 3, 12))
    const tomorrow = mountNotice(true)
    await flushPromises()
    expect(tomorrow.find('[role=dialog]').exists()).toBe(true)
  })
})
