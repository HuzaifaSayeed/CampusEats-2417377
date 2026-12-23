// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import OfflineBanner from '../components/OfflineBanner.jsx'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'

vi.mock('../hooks/useOnlineStatus.js', () => ({
  useOnlineStatus: vi.fn(),
}))

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe('OfflineBanner', () => {
  it('renders nothing when online', () => {
    useOnlineStatus.mockReturnValue(true)
    const { container } = render(<OfflineBanner />)
    expect(screen.queryByRole('status')).toBeNull()
    expect(container.firstChild).toBeNull()
  })

  it('shows the offline status message when offline', () => {
    useOnlineStatus.mockReturnValue(false)
    render(<OfflineBanner />)
    const banner = screen.getByRole('status')
    expect(banner.className).toBe('offline-banner')
    expect(banner.textContent).toMatch(/you are offline/i)
    expect(banner.textContent).toMatch(/saved on this phone/i)
  })
})