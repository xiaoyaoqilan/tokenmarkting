import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import DaylightCopyButton from '../DaylightCopyButton.vue'

function setupClipboard(writeText: (value: string) => Promise<void>) {
  vi.stubGlobal('navigator', { clipboard: { writeText } })
}

afterEach(() => vi.unstubAllGlobals())

describe('DaylightCopyButton', () => {
  it('shows confirmation only after copying the exact value', async () => {
    const copy = vi.fn().mockResolvedValue(undefined)
    setupClipboard(copy)
    const wrapper = mount(DaylightCopyButton, { props: { value: 'http://localhost/v1', label: '复制地址' } })
    await wrapper.get('button').trigger('click')
    await flushPromises()
    expect(copy).toHaveBeenCalledWith('http://localhost/v1')
    expect(wrapper.get('button').text()).toBe('已复制')
    await wrapper.setProps({ value: 'https://example.test/v1' })
    expect(wrapper.get('button').text()).toBe('复制地址')
  })

  it('keeps the copy action and gives a nearby retry alternative when denied', async () => {
    setupClipboard(vi.fn().mockRejectedValue(new Error('Denied')))
    const wrapper = mount(DaylightCopyButton, { props: { value: 'request example', label: '复制示例' } })
    await wrapper.get('button').trigger('click')
    await flushPromises()
    expect(wrapper.get('button').text()).toBe('复制示例')
    expect(wrapper.text()).toContain('复制未成功，可手动选中文字')
  })
})
