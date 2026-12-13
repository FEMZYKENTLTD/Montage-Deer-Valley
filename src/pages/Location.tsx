import { Clock, Compass, ExternalLink, MapPin, Navigation, Phone, Star } from 'lucide-react'
import { business } from '../data/business'
import { asset } from '../utils/asset'
import { CTALink } from '../components/CTALink'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export default function Location() {
  return (
    <>
      <PageHero
        image={asset('images/exterior-summer.webp')}
        alt="Montage Deer Valley in summer, set against green hillsides and aspen trees"
        eyebrow="Location"
        title="9100 Marsac Ave, Park City, Utah."
        lead="3.8 miles from the center of Park City and 36.2 miles from Downtown Salt Lake City."
      />

      {/* ── Address & actions ───────────────────────────────── */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="address-heading">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Find us"
              title="The address, exactly as listed."
            />
            <address className="mt-8 not-italic">
              <p className="font-display text-3xl font-semibold leading-snug text-ink">
                {business.address.street}
                <br />
                {business.address.city}, {business.address.state} {business.address.zip}
              </p>
              <p className="mt-4 text-[14.5px] text-stone">{business.address.country}</p>
              <dl className="mt-7 space-y-3 border-t border-line pt-6 text-[14.5px]">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-stone">Plus code</dt>
                  <dd className="font-medium text-ink">{business.address.plusCode}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-stone">Coordinates</dt>
                  <dd className="font-medium text-ink">
                    {business.coordinates.lat}, {business.coordinates.lng}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-stone">Telephone</dt>
                  <dd>
                    <a
                      href={business.phone.href}
                      className="font-medium text-ink transition-colors hover:text-copper"
                    >
                      {business.phone.display}
                    </a>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-stone">Check-in / out</dt>
                  <dd className="font-medium text-ink">
                    {business.checkIn} / {business.checkOut}
                  </dd>
                </div>
              </dl>
            </address>

            <div className="mt-9 flex flex-wrap gap-3">
              <CTALink href={business.directionsUrl} variant="solid" arrow>
                Get directions
              </CTALink>
              <CTALink href={business.phone.href} variant="outline">
                <Phone className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                Call
              </CTALink>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={business.listingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] text-stone underline-offset-4 transition-colors hover:text-copper hover:underline"
              >
                View the Google listing
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={business.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] text-stone underline-offset-4 transition-colors hover:text-copper hover:underline"
              >
                montage.com/deervalley
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-line bg-shell">
              <iframe
                src={business.mapsEmbedUrl}
                title="Map showing Montage Deer Valley at 9100 Marsac Ave, Park City, Utah"
                className="h-[380px] w-full border-0 md:h-[520px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
                <p className="flex items-center gap-2 text-[13px] text-stone">
                  <Navigation className="h-4 w-4 text-copper" strokeWidth={1.7} aria-hidden="true" />
                  Map centred on the listing’s coordinates
                </p>
                <a
                  href={business.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-copper transition-colors hover:text-ink"
                >
                  Open in Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Distances ───────────────────────────────────────── */}
      <section className="bg-shell py-16 md:py-20" aria-labelledby="distances-heading">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <h2 id="distances-heading" className="sr-only">
            Distances
          </h2>
          <ul className="grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Compass, label: 'Center of Park City', value: '3.8 miles' },
              { icon: MapPin, label: 'Downtown Salt Lake City', value: '36.2 miles' },
              { icon: Star, label: 'Google rating', value: `${business.rating} · ${business.reviewCount.toLocaleString('en-US')}` },
              { icon: Clock, label: 'Check-in from', value: business.checkIn },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 0.06} y={14} className="bg-bone">
                <li className="flex h-full items-start gap-4 px-6 py-6">
                  <item.icon className="mt-1 h-5 w-5 shrink-0 text-copper" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <p className="font-display text-2xl font-semibold text-ink">{item.value}</p>
                    <p className="mt-1 text-[13px] text-stone">{item.label}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
