import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  tone?: 'dark' | 'light'
  align?: 'start' | 'center'
  className?: string
}

const eyebrowTone = {
  dark: 'text-copper',
  light: 'text-ember',
} as const

const ruleTone = {
  dark: 'bg-copper/60',
  light: 'bg-ember/70',
} as const

const titleTone = {
  dark: 'text-ink',
  light: 'text-cream',
} as const

const leadTone = {
  dark: 'text-stone',
  light: 'text-cream/70',
} as const

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = 'dark',
  align = 'start',
  className = '',
}: SectionHeadingProps) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <div
        className={`flex items-center gap-4 ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className={`h-px w-10 ${ruleTone[tone]}`} aria-hidden="true" />
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.3em] ${eyebrowTone[tone]}`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`mt-5 font-display text-[clamp(2rem,4.4vw,3.25rem)] font-medium leading-[1.06] ${titleTone[tone]} ${className}`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`mt-5 max-w-2xl text-[17px] leading-relaxed ${leadTone[tone]} ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {lead}
        </p>
      ) : null}
    </Reveal>
  )
}
