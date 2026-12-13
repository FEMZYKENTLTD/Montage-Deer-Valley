import { Clock, Info, Star } from 'lucide-react'
import { business } from '../data/business'
import { asset } from '../utils/asset'
import { CTALink } from '../components/CTALink'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export default function Dining() {
  return (
    <>
      <PageHero
        image={asset('images/dining-apex.webp')}
        alt="Apex dining room with timber ceiling, lanterns and fireplace"
        eyebrow="Dining & Spa"
        title="Seven places to eat and drink."
        lead="The listing’s on-property directory: food & drink, health & beauty and shopping — with ratings and opening times as displayed."
      />

      {/* ── Directory counts ────────────────────────────────── */}
      <section className="bg-bone py-16 md:py-20" aria-labelledby="counts-heading">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <h2 id="counts-heading" className="sr-only">
            Directory sections
          </h2>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-4">
            {business.directoryCounts.map((section, i) => (
              <Reveal key={section.label} delay={i * 0.06} y={14} className="bg-bone">
                <li className="px-6 py-7 text-center">
                  <p className="font-display text-4xl font-semibold text-ink">{section.count}</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-copper">
                    {section.label}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Venues ──────────────────────────────────────────── */}
      <section className="bg-shell pb-20 md:pb-28" aria-labelledby="venues-heading">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <SectionHeading
            eyebrow="On the property"
            title="Venues from the listing directory."
            lead="Names, categories, floors, ratings and opening times exactly as shown on Google Maps."
          />

          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {business.venues.map((venue, i) => (
              <Reveal key={venue.name} delay={i * 0.08}>
                <li className="flex h-full flex-col justify-between gap-7 rounded-sm border border-line bg-bone p-7 transition-shadow duration-300 hover:shadow-lg md:p-9">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper">
                        {venue.type}
                        {venue.price ? ` · ${venue.price}` : ''}
                      </p>
                      <h3 className="mt-3 font-display text-[28px] font-semibold leading-tight text-ink">
                        {venue.name}
                      </h3>
                      <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.14em] text-stone">
                        {venue.floor}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-shell px-3.5 py-2 text-[13px] font-semibold text-ink">
                      <Star className="h-3.5 w-3.5 fill-copper text-copper" aria-hidden="true" />
                      {venue.rating}
                      <span className="font-normal text-stone">({venue.reviews})</span>
                    </div>
                  </div>
                  <div className="border-t border-line pt-5">
                    <p className="text-[14.5px] leading-relaxed text-stone">{venue.note}</p>
                    <p className="mt-4 flex items-center gap-2 text-[13px] font-medium text-ink">
                      <Clock className="h-4 w-4 text-copper" strokeWidth={1.7} aria-hidden="true" />
                      {venue.opens}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <p className="mt-8 flex items-start gap-2.5 text-[13.5px] leading-relaxed text-stone">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper" strokeWidth={1.7} aria-hidden="true" />
              Opening times are the values displayed on the Google Maps listing at verification
              (13 December 2026) and may vary by season. The directory also lists a “View all”
              section — call {(business.phone.display)} or use the official website for current
              hours and reservations.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Spa feature ─────────────────────────────────────── */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="spa-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <Reveal className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Wellness"
              title="Spa Montage Deer Valley."
              lead="Listed on Floor 4 of the property directory with a 4.5 rating from 94 reviews, opening at 8:00 AM. The amenity list also confirms indoor and outdoor pools, a hot tub and a fitness center."
            />
            <div className="mt-9 flex flex-wrap gap-3">
              <CTALink href={business.phone.href} variant="solid" arrow>
                Call to enquire
              </CTALink>
              <CTALink href={business.website} variant="outline">
                Official website
              </CTALink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <img
              src={asset('images/spa-pool.webp')}
              alt="Serene indoor pool with mosaic columns and orchid arrangements at the spa"
              className="aspect-[16/10] w-full rounded-sm object-cover"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      {/* ── Reservations band ───────────────────────────────── */}
      <section className="bg-pine py-16 md:py-20" aria-labelledby="reserve-heading">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6 md:px-10 lg:px-12">
          <Reveal>
            <h2
              id="reserve-heading"
              className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-tight text-cream"
            >
              Reserve a table or treatment.
            </h2>
            <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-cream/70">
              Dining and spa bookings are handled by the property directly — this proposal site
              does not process reservations.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-wrap gap-3">
            <CTALink href={business.phone.href} variant="light">
              {business.phone.display}
            </CTALink>
            <CTALink href={business.website} variant="solid" arrow>
              Visit official site
            </CTALink>
          </Reveal>
        </div>
      </section>
    </>
  )
}
