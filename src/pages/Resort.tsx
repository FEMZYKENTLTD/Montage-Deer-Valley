import { Building2, Camera, Clock, MapPin, Star } from 'lucide-react'
import { business } from '../data/business'
import { asset } from '../utils/asset'
import { AmenityGrid } from '../components/AmenityGrid'
import { CTALink } from '../components/CTALink'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const facts = [
  { icon: Star, label: 'Google rating', value: `${business.rating} · ${business.reviewCount.toLocaleString('en-US')} reviews` },
  { icon: Clock, label: 'Check-in / Check-out', value: `${business.checkIn} / ${business.checkOut}` },
  { icon: MapPin, label: 'Plus code', value: business.address.plusCode },
  { icon: Camera, label: 'Listing photographs', value: `${business.photoCount.toLocaleString('en-US')} photos` },
]

const mosaic = [
  { src: 'images/exterior-night.webp', alt: 'The resort illuminated at night in deep winter', span: 'lg:col-span-2 lg:row-span-2' },
  { src: 'images/slope.webp', alt: 'Groomed ski slope near the resort on a clear day', span: '' },
  { src: 'images/spa-pool.webp', alt: 'Indoor pool at the property spa', span: '' },
  { src: 'images/room-peak.webp', alt: 'Guest room with fireplace and snowy mountain view', span: 'lg:col-span-2' },
]

export default function Resort() {
  return (
    <>
      <PageHero
        image={asset('images/lobby-grand.webp')}
        alt="Grand lobby of Montage Deer Valley with chandelier, tapestries and twin staircases"
        eyebrow="The Resort"
        title="American craftsman style, built for the snow."
        lead={business.description}
      />

      {/* ── About ───────────────────────────────────────────── */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="about-heading">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow="About the property"
              title="A high-end retreat, 3.8 miles from Park City."
              lead={business.description}
            />
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-stone">
              The listing categorises the property as a five-star hotel in Park City, Utah, with an
              on-site directory of dining, spa and shopping venues, and a full amenity list spanning
              slopes, water, wellness and family travel.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTALink to="/stay" variant="solid" arrow>
                Plan your stay
              </CTALink>
              <CTALink to="/location" variant="outline">
                Find us
              </CTALink>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <ul className="overflow-hidden rounded-sm border border-line">
              {facts.map((fact, i) => (
                <li
                  key={fact.label}
                  className={`flex items-start gap-4 px-6 py-5 ${
                    i % 2 === 1 ? 'bg-shell' : 'bg-bone'
                  } ${i !== 0 ? 'border-t border-line' : ''}`}
                >
                  <fact.icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-copper"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-[15px] font-medium text-ink">{fact.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Amenities ───────────────────────────────────────── */}
      <section className="bg-shell py-20 md:py-28" aria-labelledby="amenities-heading">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <SectionHeading
            eyebrow="Amenities"
            title="Twenty amenities, exactly as listed."
            lead="Every item below appears on the property’s Google Maps listing — nothing added, nothing removed."
          />
          <div className="mt-12">
            <AmenityGrid />
          </div>
          <p className="mt-6 flex items-center gap-2 text-[13px] text-stone">
            <Building2 className="h-4 w-4 text-copper" strokeWidth={1.7} aria-hidden="true" />
            Amenities may change — confirm with the front desk on {business.phone.display}.
          </p>
        </div>
      </section>

      {/* ── Gallery ─────────────────────────────────────────── */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <SectionHeading
            eyebrow="Impressions"
            title="The property, through public photography."
            lead="Images sourced from the listing and public travel photography of the resort."
          />
          <div className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
            {mosaic.map((item, i) => (
              <Reveal
                key={item.src}
                delay={i * 0.07}
                className={`${item.span} overflow-hidden rounded-sm`}
              >
                <img
                  src={asset(item.src)}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
