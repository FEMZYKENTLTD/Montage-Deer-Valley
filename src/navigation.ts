export interface NavItem {
  path: string
  label: string
  /** Document title for the route. */
  title: string
}

export const siteName = 'Montage Deer Valley'

export const navItems: NavItem[] = [
  { path: '/', label: 'Home', title: `${siteName} — Five-Star Ski-In/Ski-Out Resort in Park City, Utah` },
  { path: '/resort', label: 'The Resort', title: `The Resort — ${siteName}` },
  { path: '/stay', label: 'Stay', title: `Stay — ${siteName}` },
  { path: '/dining', label: 'Dining & Spa', title: `Dining & Spa — ${siteName}` },
  { path: '/experiences', label: 'Experiences', title: `Experiences — ${siteName}` },
  { path: '/location', label: 'Location', title: `Location — ${siteName}` },
  { path: '/enquire', label: 'Enquire', title: `Enquire — ${siteName}` },
]

export const routePaths = navItems.map((item) => item.path)
