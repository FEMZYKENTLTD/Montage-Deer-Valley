import { useState, type FormEvent } from 'react'
import { Check, Copy, ExternalLink, Info, Phone, ShieldCheck } from 'lucide-react'
import { business } from '../data/business'
import { asset } from '../utils/asset'
import { CTALink } from '../components/CTALink'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

interface FormValues {
  name: string
  email: string
  phone: string
  arrival: string
  departure: string
  guests: string
  interest: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  arrival: '',
  departure: '',
  guests: '',
  interest: 'Accommodation',
  message: '',
}

const interests = ['Accommodation', 'Dining', 'Spa & wellness', 'General enquiry']

const fieldBase =
  'w-full rounded-sm border bg-bone px-4 py-3.5 text-[15px] text-ink placeholder:text-stone/60 transition-colors duration-200 focus:border-copper focus:outline-none'

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.phone.trim() && !/^[+\d][\d\s().-]{6,}$/.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number, or leave this blank.'
  }
  if (values.arrival && values.departure && values.departure < values.arrival) {
    errors.departure = 'Departure must be after arrival.'
  }
  if (values.guests && (Number(values.guests) < 1 || Number(values.guests) > 30)) {
    errors.guests = 'Guests must be between 1 and 30.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please tell us a little more (at least 10 characters).'
  }

  return errors
}

function compose(values: FormValues): string {
  const lines = [
    'ENQUIRY — Montage Deer Valley',
    '9100 Marsac Ave, Park City, UT 84060',
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
  ]

  if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`)
  if (values.arrival) lines.push(`Arrival: ${values.arrival}`)
  if (values.departure) lines.push(`Departure: ${values.departure}`)
  if (values.guests) lines.push(`Guests: ${values.guests}`)

  lines.push(`Interest: ${values.interest}`)
  lines.push('', 'Message:', values.message.trim(), '')
  lines.push('— Prepared via the KERIFEM DIGITAL VENTURES website proposal.')

  return lines.join('\n')
}

export default function Enquire() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [summary, setSummary] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const update = (key: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const firstInvalid = document.querySelector<HTMLElement>('[aria-invalid="true"]')
      firstInvalid?.focus()
      return
    }
    setSummary(compose(values))
    setCopied(false)
    window.setTimeout(() => {
      document.getElementById('enquiry-summary')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 60)
  }

  const copySummary = async () => {
    if (!summary) return
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2600)
    } catch {
      // Clipboard unavailable — the text stays visible for manual selection.
      setCopied(false)
    }
  }

  const errorText = (key: keyof FormValues) =>
    errors[key] ? (
      <p id={`${key}-error`} className="mt-1.5 text-[13px] text-copper">
        {errors[key]}
      </p>
    ) : null

  return (
    <>
      <PageHero
        image={asset('images/lobby.webp')}
        alt="Lounge seating beside a fireplace in the resort lobby"
        eyebrow="Enquire"
        title="Prepare your enquiry."
        lead="Compose your message here, then send it through the property’s own channels — by phone or via the official website."
      />

      <section className="bg-bone py-20 md:py-28" aria-labelledby="form-heading">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
          {/* ── Direct channels ── */}
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Speak directly"
              title="The fastest routes to the front desk."
            />
            <ul className="mt-9 space-y-4">
              <li>
                <a
                  href={business.phone.href}
                  className="group flex items-center justify-between gap-5 rounded-sm border border-line bg-shell px-6 py-5 transition-colors duration-300 hover:border-copper/50 hover:bg-bone"
                >
                  <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-copper" strokeWidth={1.7} aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                        Front desk
                      </p>
                      <p className="mt-1 font-display text-xl font-semibold text-ink">
                        {business.phone.display}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-copper transition-transform duration-300 group-hover:translate-x-1">
                    Call
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={business.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-5 rounded-sm border border-line bg-shell px-6 py-5 transition-colors duration-300 hover:border-copper/50 hover:bg-bone"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                      Official website
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-ink">
                      Availability &amp; booking
                    </p>
                  </div>
                  <ExternalLink
                    className="h-5 w-5 text-copper transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={business.listingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-5 rounded-sm border border-line bg-shell px-6 py-5 transition-colors duration-300 hover:border-copper/50 hover:bg-bone"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                      Google Maps
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-ink">
                      View the listing
                    </p>
                  </div>
                  <ExternalLink
                    className="h-5 w-5 text-copper transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>

            <p className="mt-8 flex items-start gap-2.5 rounded-sm border border-copper/25 bg-shell px-5 py-4 text-[13.5px] leading-relaxed text-stone">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-copper" strokeWidth={1.7} aria-hidden="true" />
              This is a static proposal site: the form below does not send anything and stores
              nothing. It prepares a message you copy and deliver yourself.
            </p>
          </Reveal>

          {/* ── Form ── */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-sm border border-line bg-shell p-7 md:p-10">
              <h2 id="form-heading" className="font-display text-3xl font-semibold text-ink">
                Compose an enquiry
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-stone">
                Fields marked * are required.
              </p>

              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone"
                    >
                      Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(e) => update('name', e.target.value)}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={`${fieldBase} mt-2 ${errors.name ? 'border-copper' : 'border-line'}`}
                      placeholder="Your full name"
                    />
                    {errorText('name')}
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => update('email', e.target.value)}
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`${fieldBase} mt-2 ${errors.email ? 'border-copper' : 'border-line'}`}
                      placeholder="you@example.com"
                    />
                    {errorText('email')}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone"
                    >
                      Phone (optional)
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      aria-invalid={errors.phone ? 'true' : undefined}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`${fieldBase} mt-2 ${errors.phone ? 'border-copper' : 'border-line'}`}
                      placeholder="+1 555 000 0000"
                    />
                    {errorText('phone')}
                  </div>
                  <div>
                    <label
                      htmlFor="guests"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone"
                    >
                      Guests (optional)
                    </label>
                    <input
                      id="guests"
                      name="guests"
                      type="number"
                      min={1}
                      max={30}
                      value={values.guests}
                      onChange={(e) => update('guests', e.target.value)}
                      aria-invalid={errors.guests ? 'true' : undefined}
                      aria-describedby={errors.guests ? 'guests-error' : undefined}
                      className={`${fieldBase} mt-2 ${errors.guests ? 'border-copper' : 'border-line'}`}
                      placeholder="2"
                    />
                    {errorText('guests')}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="arrival"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone"
                    >
                      Arrival (optional)
                    </label>
                    <input
                      id="arrival"
                      name="arrival"
                      type="date"
                      value={values.arrival}
                      onChange={(e) => update('arrival', e.target.value)}
                      className={`${fieldBase} mt-2 border-line`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="departure"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone"
                    >
                      Departure (optional)
                    </label>
                    <input
                      id="departure"
                      name="departure"
                      type="date"
                      value={values.departure}
                      onChange={(e) => update('departure', e.target.value)}
                      aria-invalid={errors.departure ? 'true' : undefined}
                      aria-describedby={errors.departure ? 'departure-error' : undefined}
                      className={`${fieldBase} mt-2 ${errors.departure ? 'border-copper' : 'border-line'}`}
                    />
                    {errorText('departure')}
                  </div>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone">
                    I’m interested in
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2.5" role="group" aria-label="Interest">
                    {interests.map((interest) => (
                      <label key={interest} className="cursor-pointer">
                        <input
                          type="radio"
                          name="interest"
                          value={interest}
                          checked={values.interest === interest}
                          onChange={() => update('interest', interest)}
                          className="peer sr-only"
                        />
                        <span className="inline-block rounded-full border border-line bg-bone px-4 py-2.5 text-[13px] font-medium text-ink transition-colors duration-200 peer-checked:border-copper peer-checked:bg-copper peer-checked:text-bone peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-copper">
                          {interest}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => update('message', e.target.value)}
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`${fieldBase} mt-2 resize-y ${errors.message ? 'border-copper' : 'border-line'}`}
                    placeholder="Dates, room preferences, dining or spa requests…"
                  />
                  {errorText('message')}
                </div>

                <p className="flex items-start gap-2.5 text-[13px] leading-relaxed text-stone">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-copper" strokeWidth={1.7} aria-hidden="true" />
                  No false confirmations: submitting prepares your text locally in the browser.
                  Nothing is transmitted, and no data is stored.
                </p>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-copper px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-bone transition-colors duration-300 hover:bg-ink sm:w-auto"
                >
                  Prepare my enquiry
                </button>
              </form>

              {/* ── Honest output ── */}
              {summary ? (
                <div
                  id="enquiry-summary"
                  className="mt-9 rounded-sm border border-copper/40 bg-bone p-6"
                  role="status"
                  aria-live="polite"
                >
                  <p className="flex items-center gap-2.5 font-display text-xl font-semibold text-ink">
                    <Check className="h-5 w-5 text-copper" aria-hidden="true" />
                    Your enquiry is ready — nothing has been sent yet.
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-stone">
                    Copy the text below and send it to the property by your preferred route, or
                    call the front desk directly.
                  </p>
                  <textarea
                    readOnly
                    value={summary}
                    aria-label="Prepared enquiry text"
                    rows={9}
                    className="mt-4 w-full rounded-sm border border-line bg-shell px-4 py-3.5 font-mono text-[13px] leading-relaxed text-ink focus:outline-none"
                    onFocus={(e) => e.currentTarget.select()}
                  />
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={copySummary}
                      className="inline-flex items-center gap-2 rounded-sm bg-ink px-5 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:bg-pine"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" /> Copy text
                        </>
                      )}
                    </button>
                    <CTALink href={business.phone.href} variant="solid">
                      Call {business.phone.display}
                    </CTALink>
                    <CTALink href={business.website} variant="outline">
                      Official website
                    </CTALink>
                    <button
                      type="button"
                      onClick={() => setSummary(null)}
                      className="inline-flex items-center px-4 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-stone underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline"
                    >
                      Edit enquiry
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
