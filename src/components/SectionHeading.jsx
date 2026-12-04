export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', light = false, children }) {
  const center = align === 'center'
  return (
    <div className={`mb-10 flex flex-col gap-4 sm:mb-14 ${center ? 'items-center text-center' : 'items-start md:flex-row md:items-end md:justify-between'}`}>
      <div className={center ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className={`mt-3 font-display text-4xl leading-[1.05] font-medium sm:text-5xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
        {center && <Ornament className="mx-auto mt-5" />}
        {subtitle && <p className={`mt-4 text-[0.95rem] leading-relaxed ${light ? 'text-sand' : 'text-taupe'}`}>{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}

// A small gold diamond ornament used as a divider.
export function Ornament({ className = '' }) {
  return (
    <div className={`flex w-28 items-center gap-2 text-gold ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-current opacity-60" />
      <span className="h-1.5 w-1.5 rotate-45 border border-current" />
      <span className="h-2 w-2 rotate-45 bg-current" />
      <span className="h-1.5 w-1.5 rotate-45 border border-current" />
      <span className="h-px flex-1 bg-current opacity-60" />
    </div>
  )
}
