import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Clock, MapPin, Phone, Star } from 'lucide-react'
import { business } from '../data/business'
import { asset } from '../utils/asset'
import { CTALink } from '../components/CTALink'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const highlights = [
  {
    image: 'images/slope.webp',
    alt: 'Groomed ski run at Deer Valley with mountain views',
    title: 'Ski-in, ski-out',
    text: 'A high-end resort built directly onto the snow — the listing describes it as ski-in / ski-out.',
  },
  {
    image: 'images/spa-pool.webp',
    alt: 'Indoor pool inside Spa Montage Deer Valley',
    title: 'Spa Montage Deer Valley',
    text: 'The property spa on Floor 4, listed as opening at 8:00 AM.',
  },
  {
    image: 'images/dining-apex.webp',
    alt: 'Apex dining room with timber ceiling and fireplace',
    title: 'Seven places to eat & drink',
    text: 'Apex, Yama Sushi, Daly’s Pub & Rec and more in the on-property directory.',
  },
  {
    image: 'images/exterior-night.webp',
    alt: 'Montage Deer Valley at night in winter with lit outdoor pools',
    title: 'Pools, hot tub & fitness',
    text: 'Indoor and outdoor pool, hot tub, fitness center and golf course on the amenities list.',
  },
]

export default function Home() {
  const reduce = useReducedMotion()

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-ink">
        <motion.img
          src={asset('images/hero-winter.webp')}
          alt="Montage Deer Valley at dusk in winter, seen from above with lit windows and snowy slopes"
          className="absolute inset-0 h-full w-full object-cover"
          initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/35 to-ink/60"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 pt-32 md:px-10 lg:px-12">
          <motion.div
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-ember" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ember">
                Park City, Utah · Five-star hotel
              </span>
            </div>
            <h1 className="mt-6 font-display text-[clamp(2.75rem,7vw,5.25rem)] font-medium leading-[1] text-cream">
              Ski-in, ski-out luxury above Park City.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-cream/80 md:text-[18px]">
              A high-end, American craftsman-style resort — {business.address.formatted}. Rated{' '}
              {business.rating} from {business.reviewCount.toLocaleString('en-US')} Google reviews.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTALink to="/stay" variant="light" arrow>
                Plan your stay
              </CTALink>
              <CTALink to="/resort" variant="ghost-light">
                Explore the resort
              </CTALink>
            </div>
          </motion.div>
        </div>

        {/* Verified fact strip */}
        <motion.dl
          className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-6 gap-y-5 border-t border-cream/15 px-6 py-6 md:grid-cols-4 md:px-10 lg:px-12"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          <div className="flex items-center gap-3">
            <Star className="h-4 w-4 shrink-0 fill-ember text-ember" aria-hidden="true" />
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/45">
                Rating
              </dt>
              <dd className="mt-1 text-[14px] font-medium text-cream">
                {business.rating} · {business.reviewCount.toLocaleString('en-US')} reviews
              </dd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 shrink-0 text-ember" strokeWidth={1.7} aria-hidden="true" />
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/45">
                Address
              </dt>
              <dd className="mt-1 text-[14px] font-medium text-cream">{business.address.street}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 shrink-0 text-ember" strokeWidth={1.7} aria-hidden="true" />
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/45">
                Telephone
              </dt>
              <dd className="mt-1 text-[14px] font-medium text-cream">
                <a href={business.phone.href} className="transition-colors hover:text-ember">
                  {business.phone.display}
                </a>
              </dd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-4 w-4 shrink-0 text-ember" strokeWidth={1.7} aria-hidden="true" />
            <div>
              <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/45">
                Check-in / out
              </dt>
              <dd className="mt-1 text-[14px] font-medium text-cream">
                {business.checkIn} / {business.checkOut}
              </dd>
            </div>
          </div>
        </motion.dl>
      </section>

      {/* ── Introduction ─────────────────────────────────────── */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="intro-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <Reveal>
            <div className="relative">
              <img
                src={asset('images/lobby.webp')}
                alt="Warm timber lobby of Montage Deer Valley with leather seating and a lit fireplace"
                className="aspect-[4/3] w-full rounded-sm object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute -bottom-6 -right-4 hidden bg-pine px-7 py-5 text-cream shadow-xl md:block">
                <p className="font-display text-3xl font-semibold leading-none">
                  {business.rating}
                  <span className="text-ember">★</span>
                </p>
                <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-cream/60">
                  {business.reviewCount.toLocaleString('en-US')} Google reviews
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="The resort"
              title={
                <>
                  High-end by design.
                  <br />
                  Ski-in by nature.
                </>
              }
              lead={business.description}
            />
            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
              {business.distances.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper">
                    {item.value}
                  </dt>
                  <dd className="mt-1.5 text-[14px] text-stone">from {item.label}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9">
              <CTALink to="/resort" variant="outline" arrow>
                Discover the resort
              </CTALink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Highlights ───────────────────────────────────────── */}
      <section className="bg-shell py-20 md:py-28" aria-labelledby="highlights-heading">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <SectionHeading
            eyebrow="Highlights"
            title="Everything the listing promises — in one place."
            lead="Four verified facets of the property, taken directly from its Google Maps listing."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <article className="group relative h-full overflow-hidden rounded-sm bg-ink">
                  <img
                    src={asset(item.image)}
                    alt={item.alt}
                    className="aspect-[4/5] w-full object-cover opacity-85 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl font-semibold text-cream">{item.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-cream/70">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stay teaser ──────────────────────────────────────── */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="stay-teaser">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <Reveal className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Stay"
              title="Rooms made for firelight and snow."
              lead="Guest rooms and suites with free Wi-Fi, room service, air-conditioning and kitchens in some rooms — pet-friendly and smoke-free."
            />
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {['Free Wi-Fi', 'Room service', 'Kitchens in some rooms', 'Pet-friendly', 'Smoke-free', 'Kid-friendly'].map(
                (label) => (
                  <li
                    key={label}
                    className="rounded-full border border-line bg-shell px-4 py-2 text-[12px] font-medium text-ink/80"
                  >
                    {label}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTALink to="/stay" variant="solid" arrow>
                View the stay
              </CTALink>
              <CTALink href={business.website} variant="outline">
                Official website
              </CTALink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <img
              src={asset('images/room-king.webp')}
              alt="King guest room with lit fireplace, balcony and mountain view at Montage Deer Valley"
              className="aspect-[4/3] w-full rounded-sm object-cover"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      {/* ── From the property (owner post) ───────────────────── */}
      <section className="bg-pine py-20 md:py-28" aria-labelledby="owner-post">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
          <Reveal>
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-ember/70" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ember">
                From the property · {business.ownerPost.date}
              </span>
              <span className="h-px w-10 bg-ember/70" aria-hidden="true" />
            </div>
            <h2
              id="owner-post"
              className="mt-6 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.08] text-cream"
            >
              {business.ownerPost.title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-cream/75">
              {business.ownerPost.body}
            </p>
            <div className="mt-9 flex justify-center">
              <CTALink href={business.ownerPost.url} variant="light" arrow>
                Learn more
              </CTALink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── On the property ──────────────────────────────────── */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="venues-heading">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Directory"
              title="On the property."
              lead="Venues shown in the listing’s directory, with their listed opening times."
            />
            <Reveal delay={0.15}>
              <Link
                to="/dining"
                className="group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-copper transition-colors hover:text-ink"
              >
                Dining &amp; spa details
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {business.venues.map((venue, i) => (
              <Reveal key={venue.name} delay={i * 0.06} y={16} className="bg-bone">
                <li className="flex h-full flex-col justify-between gap-6 p-6 transition-colors duration-300 hover:bg-shell">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">
                      {venue.type}
                    </p>
                    <h3 className="mt-2.5 font-display text-2xl font-semibold leading-tight text-ink">
                      {venue.name}
                    </h3>
                    <p className="mt-2 text-[13px] text-stone">{venue.floor}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-line pt-4 text-[13px]">
                    <span className="flex items-center gap-1.5 font-medium text-ink">
                      <Star className="h-3.5 w-3.5 fill-copper text-copper" aria-hidden="true" />
                      {venue.rating}
                      <span className="text-stone">({venue.reviews})</span>
                    </span>
                    <span className="text-stone">{venue.opens}</span>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Closing call to action ───────────────────────────── */}
      <section className="relative overflow-hidden bg-ink py-20 md:py-24" aria-labelledby="cta-heading">
        <img
          src={asset('images/exterior-summer.webp')}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/55" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <Reveal className="max-w-2xl">
            <h2
              id="cta-heading"
              className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.06] text-cream"
            >
              Planning a stay at Montage Deer Valley?
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-cream/70">
              Call the front desk directly, or prepare an enquiry you can send through the
              property’s own channels.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTALink href={business.phone.href} variant="light" arrow>
                Call {business.phone.display}
              </CTALink>
              <CTALink to="/enquire" variant="solid">
                Prepare an enquiry
              </CTALink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
