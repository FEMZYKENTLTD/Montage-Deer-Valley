interface MarkProps {
  className?: string
}

/** The proposal's original mountain monogram for the property. */
export function Mark({ className = 'h-9 w-9' }: MarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Montage Deer Valley monogram"
    >
      <rect width="64" height="64" rx="14" fill="currentColor" opacity="0" />
      <path
        d="M6 46 L21.5 17 L31 33 L37.5 21 L58 46 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="47" cy="13" r="3.2" fill="#c97c3f" />
      <path
        d="M6 53 H58"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

interface WordmarkProps {
  className?: string
  markClassName?: string
}

export function Wordmark({ className = '', markClassName }: WordmarkProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <Mark className={markClassName ?? 'h-8 w-8 shrink-0'} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[22px] font-semibold tracking-[0.02em]">
          Montage
        </span>
        <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.42em] opacity-75">
          Deer Valley
        </span>
      </span>
    </span>
  )
}
