import { vi, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// React Testing Library auto-cleanup relies on a global afterEach,
// which is unavailable with Vitest globals disabled.
afterEach(() => {
  cleanup()
})

// ── jsdom shims for browser APIs used by the app & motion ──
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo

Element.prototype.scrollIntoView = vi.fn()

if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      // Report reduced-motion as active so components skip exit animations;
      // jsdom in CI does not reliably tick requestAnimationFrame.
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  })
}

if (!window.IntersectionObserver) {
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    value: class {
      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
      takeRecords = vi.fn()
    },
  })
}

if (!navigator.clipboard) {
  Object.defineProperty(navigator, 'clipboard', {
    writable: true,
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
  })
}
