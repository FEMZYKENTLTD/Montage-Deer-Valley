import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

type Variant = 'solid' | 'light' | 'outline' | 'ghost-light'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  arrow?: boolean
  className?: string
}

interface LinkProps extends BaseProps {
  to: string
  href?: undefined
}

interface AnchorProps extends BaseProps {
  href: string
  to?: undefined
}

type CTALinkProps = LinkProps | AnchorProps

const variants: Record<Variant, string> = {
  solid: 'bg-copper text-bone hover:bg-ink',
  light: 'border border-cream/45 text-cream hover:bg-cream hover:text-ink',
  outline: 'border border-ink/25 text-ink hover:bg-ink hover:text-cream',
  'ghost-light': 'text-cream hover:text-ember',
}

const base =
  'group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300'

export function CTALink(props: CTALinkProps) {
  const { children, variant = 'solid', arrow = false, className = '' } = props
  const classes = `${base} ${variants[variant]} ${className}`
  const content = (
    <>
      {children}
      {arrow ? (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      ) : null}
    </>
  )

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    )
  }

  return (
    <a
      href={props.href}
      className={classes}
      target={props.href.startsWith('http') ? '_blank' : undefined}
      rel={props.href.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {content}
    </a>
  )
}
