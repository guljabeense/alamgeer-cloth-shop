import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageHeader({ eyebrow, title, subtitle, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-beige">
      <div className="pattern-diamond absolute inset-0 text-gold/[0.08]" />
      <div className="container-x relative py-14 text-center sm:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-[0.68rem] tracking-[0.2em] text-taupe uppercase">
          <Link to="/" className="hover:text-gold">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3" />
              {c.to ? <Link to={c.to} className="hover:text-gold">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
            </span>
          ))}
        </nav>
        {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
        <h1 className="mt-3 font-display text-4xl font-medium sm:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-xl text-[0.95rem] text-taupe">{subtitle}</p>}
      </div>
    </section>
  )
}
