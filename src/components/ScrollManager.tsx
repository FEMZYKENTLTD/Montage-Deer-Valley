import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { navItems } from '../navigation'

const NOT_FOUND_TITLE = `Page not found — Montage Deer Valley`

/** Resets scroll and sets the document title on every route change. */
export function ScrollManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    const match = navItems.find((item) => item.path === pathname)
    document.title = match ? match.title : NOT_FOUND_TITLE
  }, [pathname])

  return null
}
