import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

beforeEach(() => {
  // Reset document title between tests (ScrollManager sets it).
  document.title = ''
})

describe('site-wide rendering', () => {
  it('renders the homepage hero with verified facts', () => {
    renderAt('/')
    expect(
      screen.getByRole('heading', { level: 1, name: /ski-in, ski-out luxury above park city/i }),
    ).toBeTruthy()
    // Address appears in the hero fact strip, mobile panel and footer.
    expect(screen.getAllByText(/9100 Marsac Ave/i).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/\(435\) 604-1300/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/4\.7 · 1,761 reviews/).length).toBeGreaterThan(0)
  })

  it('sets a unique document title per route', async () => {
    renderAt('/resort')
    await waitFor(() => expect(document.title).toBe('The Resort — Montage Deer Valley'))
  })

  const routes: Array<[string, RegExp]> = [
    ['/resort', /american craftsman style, built for the snow/i],
    ['/stay', /rooms made for firelight and snow/i],
    ['/dining', /seven places to eat and drink/i],
    ['/experiences', /the season, at your doorstep/i],
    ['/location', /9100 marsac ave, park city, utah/i],
    ['/enquire', /prepare your enquiry/i],
    ['/does-not-exist', /this trail ends here/i],
  ]

  for (const [path, heading] of routes) {
    it(`renders ${path} without crashing`, () => {
      const { container } = renderAt(path)
      expect(container.querySelector('h1')?.textContent ?? '').toMatch(heading)
    })
  }

  it('renders the footer disclaimer crediting KERIFEM DIGITAL VENTURES', () => {
    renderAt('/')
    expect(screen.getByText(/KERIFEM DIGITAL VENTURES/i)).toBeTruthy()
    expect(screen.getByText(/not been commissioned, reviewed or endorsed/i)).toBeTruthy()
  })
})

describe('navigation', () => {
  it('navigates from the home page to The Resort via the header', async () => {
    renderAt('/')
    const resortLinks = screen.getAllByRole('link', { name: 'The Resort' })
    fireEvent.click(resortLinks[0])
    await waitFor(() =>
      expect(screen.getByRole('heading', { level: 1, name: /american craftsman style/i })).toBeTruthy(),
    )
    expect(document.title).toBe('The Resort — Montage Deer Valley')
  })

  it('opens the mobile menu, navigates, and closes on route change', async () => {
    renderAt('/')
    const openButton = screen.getByRole('button', { name: /open menu/i })
    fireEvent.click(openButton)

    const dialog = screen.getByRole('dialog', { name: /site menu/i })
    expect(within(dialog).getByRole('link', { name: /stay/i })).toBeTruthy()

    fireEvent.click(within(dialog).getByRole('link', { name: /stay/i }))
    await waitFor(
      () =>
        expect(screen.getByRole('heading', { level: 1, name: /rooms made for firelight/i })).toBeTruthy(),
      { timeout: 8000, interval: 50 },
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), {
      timeout: 8000,
      interval: 50,
    })
  })

  it('closes the mobile menu with the Escape key', async () => {
    renderAt('/')
    fireEvent.click(screen.getByRole('button', { name: /open menu/i }))
    expect(screen.getByRole('dialog')).toBeTruthy()
    fireEvent.keyDown(window, { key: 'Escape' })
    // AnimatePresence removes the panel after its exit transition
    // (allow generous time — CI runners throttle animation frames).
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull(), {
      timeout: 8000,
      interval: 50,
    })
  })
})

describe('enquiry form (frontend-only mechanism)', () => {
  function fillValidForm() {
    fireEvent.change(screen.getByLabelText(/name \*/i), { target: { value: 'Ada Okafor' } })
    fireEvent.change(screen.getByLabelText(/email \*/i), {
      target: { value: 'ada@example.com' },
    })
    fireEvent.change(screen.getByLabelText(/message \*/i), {
      target: { value: 'We would like to enquire about a king room in January.' },
    })
  }

  it('shows honest validation errors when submitted empty', () => {
    renderAt('/enquire')
    fireEvent.click(screen.getByRole('button', { name: /prepare my enquiry/i }))
    expect(screen.getByText(/please enter your name/i)).toBeTruthy()
    expect(screen.getByText(/please enter a valid email address/i)).toBeTruthy()
    expect(screen.queryByText(/your enquiry is ready/i)).toBeNull()
  })

  it('prepares a local summary without claiming a submission was sent', async () => {
    renderAt('/enquire')
    fillValidForm()
    fireEvent.click(screen.getByRole('button', { name: /prepare my enquiry/i }))

    const status = await screen.findByText(/your enquiry is ready — nothing has been sent yet/i)
    expect(status).toBeTruthy()

    const summary = screen.getByLabelText(/prepared enquiry text/i) as HTMLTextAreaElement
    expect(summary.value).toContain('Ada Okafor')
    expect(summary.value).toContain('ada@example.com')
    expect(summary.value).toContain('ENQUIRY — Montage Deer Valley')

    // Honest language only — no false confirmation wording.
    expect(screen.queryByText(/successfully submitted/i)).toBeNull()
    expect(screen.queryByText(/we will get back to you shortly/i)).toBeNull()
  })

  it('validates departure date against arrival date', () => {
    renderAt('/enquire')
    fillValidForm()
    fireEvent.change(screen.getByLabelText(/arrival \(optional\)/i), {
      target: { value: '2027-02-10' },
    })
    fireEvent.change(screen.getByLabelText(/departure \(optional\)/i), {
      target: { value: '2027-02-05' },
    })
    fireEvent.click(screen.getByRole('button', { name: /prepare my enquiry/i }))
    expect(screen.getByText(/departure must be after arrival/i)).toBeTruthy()
  })

  it('offers copy / call / official-site actions after preparing', async () => {
    renderAt('/enquire')
    fillValidForm()
    fireEvent.click(screen.getByRole('button', { name: /prepare my enquiry/i }))
    await screen.findByText(/your enquiry is ready/i)

    expect(screen.getByRole('button', { name: /copy text/i })).toBeTruthy()
    const callLink = screen.getByRole('link', { name: /call \(435\) 604-1300/i })
    expect(callLink.getAttribute('href')).toBe('tel:+14356041300')
    const official = screen.getAllByRole('link', { name: /official website/i })[0]
    expect(official.getAttribute('href')).toBe('https://www.montage.com/deervalley/')
  })
})

describe('contact destinations', () => {
  it('uses only the verified telephone number in tel: links', () => {
    const { container } = renderAt('/location')
    const telLinks = Array.from(container.querySelectorAll('a[href^="tel:"]'))
    expect(telLinks.length).toBeGreaterThan(0)
    for (const link of telLinks) {
      expect(link.getAttribute('href')).toBe('tel:+14356041300')
    }
  })

  it('links the verified Google Maps directions endpoint', () => {
    renderAt('/location')
    const directions = screen.getAllByRole('link', { name: /get directions/i })[0]
    expect(directions.getAttribute('href')).toContain(
      'https://www.google.com/maps/dir/?api=1&destination=40.6160648',
    )
  })
})
