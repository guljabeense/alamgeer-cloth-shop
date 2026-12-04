import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProductCard from './ProductCard'
import SectionHeading from './SectionHeading'

export default function ProductSection({ id, eyebrow, title, subtitle, products, viewAllTo, viewAllLabel = 'View All', className = '' }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} align="left">
          {viewAllTo && (
            <Link to={viewAllTo} className="group inline-flex shrink-0 items-center gap-2 border-b border-ink pb-1 text-xs whitespace-nowrap tracking-[0.2em] uppercase transition-colors hover:border-gold hover:text-gold">
              {viewAllLabel} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </SectionHeading>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
