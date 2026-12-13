import { motion, useReducedMotion } from 'motion/react'

interface PageHeroProps {
  image: string
  alt: string
  eyebrow: string
  title: string
  lead?: string
  tall?: boolean
}

/** Interior page header with photographic backdrop. */
export function PageHero({ image, alt, eyebrow, title, lead, tall = false }: PageHeroProps) {
  const reduce = useReducedMotion()

  return (
    <header
      className={`relative flex items-end overflow-hidden bg-ink ${
        tall ? 'min-h-[72vh]' : 'min-h-[52vh]'
      }`}
    >
      <motion.img
        src={image}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        loading="eager"
        decoding="async"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/55"
        aria-hidden="true"
      />
      <motion.div
        className="relative z-10 w-full px-6 pb-14 pt-32 md:px-10 lg:px-16 lg:pb-20"
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-ember" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ember">
              {eyebrow}
            </span>
          </div>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.02] text-cream">
            {title}
          </h1>
          {lead ? (
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-cream/75">{lead}</p>
          ) : null}
        </div>
      </motion.div>
    </header>
  )
}
