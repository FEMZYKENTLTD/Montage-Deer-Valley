import { CTALink } from '../components/CTALink'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-bone px-6 pt-24">
      <div className="max-w-lg text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-copper">404</p>
        <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-tight text-ink">
          This trail ends here.
        </h1>
        <p className="mt-5 text-[16px] leading-relaxed text-stone">
          The page you were looking for does not exist on this site.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <CTALink to="/" variant="solid" arrow>
            Back to home
          </CTALink>
          <CTALink to="/location" variant="outline">
            Find the resort
          </CTALink>
        </div>
      </div>
    </section>
  )
}
