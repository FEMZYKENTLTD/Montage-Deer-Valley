import { Link } from 'react-router-dom'
import { ExternalLink, MapPin, Phone, Star } from 'lucide-react'
import { business, photoCredits } from '../data/business'
import { navItems } from '../navigation'
import { Wordmark } from './Logo'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Montage Deer Valley — home" className="inline-block text-cream">
              <Wordmark />
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-cream/60">
              {business.category} · ski-in / ski-out · Park City, Utah
            </p>
            <p className="mt-4 flex items-center gap-2 text-[14px] text-cream/80">
              <Star className="h-4 w-4 fill-ember text-ember" aria-hidden="true" />
              <span>
                {business.rating} rating · {business.reviewCount.toLocaleString('en-US')} Google
                reviews
              </span>
            </p>
            <a
              href={business.listingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-[13px] text-cream/60 underline-offset-4 transition-colors hover:text-ember hover:underline"
            >
              View the Google listing
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-ember">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[14px] text-cream/70 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-ember">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-[14px] text-cream/70">
              <li>
                <a
                  href={business.phone.href}
                  className="inline-flex items-start gap-3 transition-colors hover:text-cream"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ember" strokeWidth={1.7} aria-hidden="true" />
                  <span>{business.phone.display}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" strokeWidth={1.7} aria-hidden="true" />
                <span>
                  {business.address.street}
                  <br />
                  {business.address.city}, {business.address.state} {business.address.zip}
                </span>
              </li>
              <li>
                <a
                  href={business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-cream"
                >
                  montage.com/deervalley
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-ember">
              Stay
            </h2>
            <dl className="mt-5 space-y-3 text-[14px] text-cream/70">
              <div className="flex justify-between gap-3">
                <dt>Check-in</dt>
                <dd className="text-cream">{business.checkIn}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Check-out</dt>
                <dd className="text-cream">{business.checkOut}</dd>
              </div>
            </dl>
            <Link
              to="/enquire"
              className="mt-6 inline-flex rounded-full bg-copper px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:bg-ember"
            >
              Enquire
            </Link>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/10 pt-8">
          <p className="max-w-4xl text-[12px] leading-relaxed text-cream/45">
            Website proposal prepared by <strong className="font-semibold text-cream/70">KERIFEM DIGITAL VENTURES</strong>.
            This is an independent design concept. It has not been commissioned, reviewed or endorsed
            by Montage Deer Valley or its operators. Business information is sourced from the
            property's public Google Maps listing.
          </p>
          <div className="mt-5 flex flex-col gap-2 text-[12px] text-cream/40 md:flex-row md:items-center md:justify-between">
            <span>
              © {year} {business.name}. Listing photography via public sources: {photoCredits.join(', ')}.
            </span>
            <span>Park City, Utah · USA</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
