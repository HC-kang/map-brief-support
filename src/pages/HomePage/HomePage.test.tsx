import { act, render, screen } from '@/test/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '@/i18n'
import { HomePage } from './HomePage'
import { leaveFor } from './leave'

vi.mock('./leave', () => ({ leaveFor: vi.fn() }))

describe('HomePage', () => {
  const before = i18n.language

  beforeEach(() => vi.mocked(leaveFor).mockClear())
  afterEach(async () => {
    await act(() => i18n.changeLanguage(before))
  })

  it('sends Korean visitors to the introduction on blue-rabbit.kr', async () => {
    await i18n.changeLanguage('ko')
    render(<HomePage />)
    expect(leaveFor).toHaveBeenCalledExactlyOnceWith('https://blue-rabbit.kr/map-brief')
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument()
  })

  it('keeps the English page for English visitors', async () => {
    await i18n.changeLanguage('en')
    render(<HomePage />)
    expect(leaveFor).not.toHaveBeenCalled()
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('leaves when an English visitor switches to Korean', async () => {
    await i18n.changeLanguage('en')
    render(<HomePage />)
    await act(() => i18n.changeLanguage('ko'))
    expect(leaveFor).toHaveBeenCalledOnce()
  })
})
