import { act, render, screen } from '@/test/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import i18n from '@/i18n'
import { PrivacyPage } from './PrivacyPage'

describe('PrivacyPage', () => {
  const before = i18n.language
  afterEach(async () => {
    await act(() => i18n.changeLanguage(before))
  })

  it.each([
    ['ko', '설정에서 iCloud 동기화를 켜면', /외부 서버로 데이터를 전송하지 않습니다|사용 통계|앱 내 공지/],
    ['en', 'If you turn on iCloud sync in Settings', /does not transmit data to external servers|usage statistics|in-app notification/],
  ])('describes what the app does today (%s)', async (language, sync, outdated) => {
    await i18n.changeLanguage(language)
    const { container } = render(<PrivacyPage />)
    expect(screen.getByText(sync, { exact: false }).tagName).toBe('P')
    expect(container.textContent).not.toMatch(outdated)
  })
})
