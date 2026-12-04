import { Link } from 'react-router-dom'

export default function Logo({ light = false, className = '', onClick }) {
  return (
    <Link to="/" onClick={onClick} aria-label="Alamgeer Cloth Shop, home" className={`group inline-flex flex-col items-center leading-none ${className}`}>
      <span className={`font-display text-[1.65rem] font-semibold tracking-[0.28em] transition-colors sm:text-3xl ${light ? 'text-white' : 'text-ink'} group-hover:text-gold`}>
        ALAMGEER
      </span>
      <span className="mt-1 flex w-full items-center gap-2">
        <span className="h-px flex-1 bg-gold/70" />
        <span className="text-[0.55rem] font-medium tracking-[0.45em] text-gold sm:text-[0.6rem]">CLOTH SHOP</span>
        <span className="h-px flex-1 bg-gold/70" />
      </span>
    </Link>
  )
}
