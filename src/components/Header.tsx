import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, Phone, X } from 'lucide-react'
import { navItems } from '../navigation'
import { business } from '../data/business'
import { Wordmark } from './Logo'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile panel whenever the route changes.
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // Lock body scroll while the panel is open; Escape closes it.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          solid
            ? 'border-b border-line/70 bg-bone/95 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-ink/55 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8 lg:px-12">
          <Link
            to="/"
            aria-label="Montage Deer Valley — home"
            className={`transition-colors duration-300 ${
              solid ? 'text-ink' : 'text-cream'
            }`}
          >
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navItems
                .filter((item) => item.path !== '/enquire')
                .map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `relative py-2 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-copper after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                          isActive
                            ? 'text-copper after:scale-x-100'
                            : solid
                              ? 'text-ink/75 hover:text-ink'
                              : 'text-cream/85 hover:text-cream'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={business.phone.href}
              className={`hidden items-center gap-2 text-[13px] font-medium transition-colors duration-300 md:flex ${
                solid ? 'text-ink hover:text-copper' : 'text-cream hover:text-ember'
              }`}
            >
              <Phone className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              {business.phone.display}
            </a>
            <Link
              to="/enquire"
              className={`hidden rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 sm:inline-flex ${
                solid
                  ? 'bg-copper text-bone hover:bg-ink'
                  : 'bg-cream/95 text-ink hover:bg-ember hover:text-bone'
              }`}
            >
              Enquire
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
                solid
                  ? 'border-ink/20 text-ink hover:bg-ink hover:text-cream'
                  : 'border-cream/40 text-cream hover:bg-cream hover:text-ink'
              }`}
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-50 bg-ink lg:hidden"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            {...(reduce ? {} : { exit: { opacity: 0 } })}
            transition={reduce ? { duration: 0 } : { duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="flex h-16 items-center justify-between px-5 md:h-20 md:px-8">
              <Link to="/" aria-label="Montage Deer Valley — home" className="text-cream">
                <Wordmark />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/40 text-cream transition-colors duration-300 hover:bg-cream hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="px-6 pt-6 md:px-10">
              <ul className="space-y-1">
                {navItems.map((item, i) => (
                  <motion.li
                    key={item.path}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `flex items-baseline gap-4 border-b border-cream/10 py-4 font-display text-3xl font-medium transition-colors duration-300 md:text-4xl ${
                          isActive ? 'text-ember' : 'text-cream hover:text-ember'
                        }`
                      }
                    >
                      <span className="w-8 font-sans text-[11px] font-medium tracking-[0.2em] text-cream/40">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {item.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="absolute inset-x-0 bottom-0 border-t border-cream/10 px-6 py-6 md:px-10">
              <a
                href={business.phone.href}
                className="flex items-center gap-3 text-cream transition-colors hover:text-ember"
              >
                <Phone className="h-4 w-4 text-ember" strokeWidth={1.7} aria-hidden="true" />
                <span className="text-[15px] font-medium">{business.phone.display}</span>
              </a>
              <p className="mt-2 text-[13px] leading-relaxed text-cream/55">
                {business.address.formatted}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
