import { BedDouble, Calendar, Clock, ExternalLink, Phone } from 'lucide-react'
import { business } from '../data/business'
import { asset } from '../utils/asset'
import { CTALink } from '../components/CTALink'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const inRoom = [
  'Free Wi-Fi',
  'Room service',
  'Kitchens in some rooms',
  'Air-conditioned',
  'Laundry service',
  'Accessible',
  'Pet-friendly',
  'Kid-friendly',
  'Smoke-free',
]

export default function Stay() {
  return (
    <>
      <PageHero
        image={asset('images/room-king.webp')}
        alt="King guest room with lit fireplace, balcony and mountain view"
        eyebrow="Stay"
        title="Rooms made for firelight and snow."
        lead="Guest rooms and suites with the services verified on the property listing."
      />

      {/* ── Overview ────────────────────────────────────────── */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="overview-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Accommodation"
              title="Comfort, verified line by line."
              lead="The listing advertises free Wi-Fi, room service, kitchens in some rooms, air-conditioning and laundry service — alongside a pet-friendly, kid-friendly, smoke-free policy."
            />
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {inRoom.map((label) => (
                <li
                  key={label}
                  className="rounded-full border border-line bg-shell px-4 py-2 text-[12px] font-medium text-ink/80"
                >
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <img
              src={asset('images/room-peak.webp')}
              alt="Guest room with four-poster bed, armchair, fireplace and snowy mountain view from the balcony"
              className="aspect-[4/3] w-full rounded-sm object-cover"
              loading="lazy"
              decoding="async"
            />
            <p className="mt-3 text-[12.5px] text-stone">
              Guest room photography via public sources — see photo credits in the repository.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Room options ────────────────────────────────────── */}
      <section className="bg-shell py-20 md:py-28" aria-labelledby="options-heading">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <SectionHeading
            eyebrow="Room options"
            title="Bed configurations on the listing."
            lead="The rate cards shown on the Google Maps listing offer two bed configurations. Live availability and pricing are held by the property’s official website."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {business.roomOptions.map((option, i) => (
              <Reveal key={option} delay={i * 0.1}>
                <article className="flex h-full flex-col justify-between gap-8 rounded-sm border border-line bg-bone p-8 transition-shadow duration-300 hover:shadow-lg md:p-10">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper">
                        Listed option {String(i + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-3 font-display text-3xl font-semibold text-ink">{option}</h3>
                    </div>
                    <BedDouble className="h-8 w-8 text-copper/70" strokeWidth={1.4} aria-hidden="true" />
                  </div>
                  <p className="text-[14.5px] leading-relaxed text-stone">
                    Shown in the listing’s rate cards for this property. Rates and taxes vary by
                    dates and provider.
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <p className="mt-8 flex items-start gap-2.5 text-[13.5px] leading-relaxed text-stone">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-copper" strokeWidth={1.7} aria-hidden="true" />
              This proposal site does not take reservations. Availability is confirmed through the
              property’s official website or by telephone.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Practical information ───────────────────────────── */}
      <section className="bg-ink py-20 md:py-28" aria-labelledby="practical-heading">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Practical information"
              title="Arrival & departure."
              tone="light"
              lead={`Check-in from ${business.checkIn}. Check-out by ${business.checkOut}. The front desk is reachable on ${business.phone.display}.`}
            />
            <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-cream/15 pt-7">
              <div>
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Check-in
                </dt>
                <dd className="mt-2 font-display text-3xl font-semibold text-cream">
                  {business.checkIn}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Check-out
                </dt>
                <dd className="mt-2 font-display text-3xl font-semibold text-cream">
                  {business.checkOut}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-center gap-4">
            <a
              href={business.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-6 rounded-sm border border-cream/20 bg-cream/[0.04] px-7 py-6 transition-colors duration-300 hover:border-ember/60 hover:bg-cream/[0.08]"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
                  Official website
                </p>
                <p className="mt-1.5 font-display text-2xl font-semibold text-cream">
                  Check availability
                </p>
              </div>
              <ExternalLink
                className="h-6 w-6 shrink-0 text-cream/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={business.phone.href}
              className="group flex items-center justify-between gap-6 rounded-sm border border-cream/20 bg-cream/[0.04] px-7 py-6 transition-colors duration-300 hover:border-ember/60 hover:bg-cream/[0.08]"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
                  Front desk
                </p>
                <p className="mt-1.5 font-display text-2xl font-semibold text-cream">
                  {business.phone.display}
                </p>
              </div>
              <Phone
                className="h-6 w-6 shrink-0 text-cream/70 transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
            </a>
            <CTALink to="/enquire" variant="light" arrow className="self-start">
              Prepare an enquiry
            </CTALink>
          </Reveal>
        </div>
      </section>
    </>
  )
}
