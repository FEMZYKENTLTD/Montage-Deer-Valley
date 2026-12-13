import { Dumbbell, Flame, Flag, Sparkles, Waves, Wine } from 'lucide-react'
import { business } from '../data/business'
import { asset } from '../utils/asset'
import { CTALink } from '../components/CTALink'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const wellness = [
  { icon: Waves, label: 'Indoor & outdoor pool', note: 'Listed amenity' },
  { icon: Flame, label: 'Hot tub', note: 'Listed amenity' },
  { icon: Sparkles, label: 'Spa', note: 'Spa Montage Deer Valley · Floor 4' },
  { icon: Dumbbell, label: 'Fitness center', note: 'Listed amenity' },
  { icon: Flag, label: 'Golf course', note: 'Listed amenity' },
  { icon: Wine, label: 'Bar', note: 'Listed amenity' },
]

export default function Experiences() {
  return (
    <>
      <PageHero
        image={asset('images/slope.webp')}
        alt="Freshly groomed ski run at Deer Valley under a clear blue sky"
        eyebrow="Experiences"
        title="The season, at your doorstep."
        lead="A ski-in / ski-out resort with slopes, water and wellness — as described on the property listing."
        tall
      />

      {/* ── Ski-in / ski-out ────────────────────────────────── */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="slopes-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="On the snow"
              title="Ski-in, ski-out — by the listing’s own description."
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
              <CTALink to="/location" variant="outline" arrow>
                Getting here
              </CTALink>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <img
              src={asset('images/exterior-night.webp')}
              alt="The resort glowing at night in winter beside lit outdoor pools and snowy trees"
              className="aspect-[4/3] w-full rounded-sm object-cover"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>

      {/* ── Wellness grid ───────────────────────────────────── */}
      <section className="bg-shell py-20 md:py-28" aria-labelledby="wellness-heading">
        <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
          <SectionHeading
            eyebrow="Wellness & leisure"
            title="Water, warmth and movement."
            lead="Facilities confirmed on the property’s amenity list."
          />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {wellness.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.05} y={14} className="bg-bone">
                <li className="flex h-full items-start gap-4 px-7 py-7 transition-colors duration-300 hover:bg-shell">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-copper/30 bg-bone">
                    <item.icon className="h-5 w-5 text-copper" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">{item.label}</h3>
                    <p className="mt-1 text-[13px] text-stone">{item.note}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Seasonal offer (owner post) ─────────────────────── */}
      <section className="relative overflow-hidden bg-ink py-20 md:py-28" aria-labelledby="season-heading">
        <img
          src={asset('images/exterior-summer.webp')}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-15"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-6 md:px-10">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-ember" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ember">
                From the property · {business.ownerPost.date}
              </span>
            </div>
            <h2
              id="season-heading"
              className="mt-6 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.06] text-cream"
            >
              {business.ownerPost.title}
            </h2>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-cream/75">
              {business.ownerPost.body}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTALink href={business.ownerPost.url} variant="light" arrow>
                Learn more
              </CTALink>
              <CTALink to="/enquire" variant="solid">
                Prepare an enquiry
              </CTALink>
            </div>
            <p className="mt-7 text-[12.5px] text-cream/45">
              Published by the property on its Google Maps listing.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
