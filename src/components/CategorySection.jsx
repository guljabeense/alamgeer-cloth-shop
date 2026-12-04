import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORY_CARDS, unsplash } from '../data/products'
import SectionHeading from './SectionHeading'

export default function CategorySection() {
  return (
    <section id="collections" className="container-x py-20 sm:py-28">
      <SectionHeading
        eyebrow="Our Collections"
        title="Shop by Category"
        subtitle="From everyday shalwar kameez to warm winter layers for mountain evenings, find the right outfit for every occasion."
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
        {CATEGORY_CARDS.map((c, i) => (
          <Link
            key={c.title}
            to={c.to}
            className={`group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden bg-beige p-4 sm:p-7 ${i === 0 || i === 3 ? 'lg:aspect-[4/5]' : 'lg:aspect-[4/5]'}`}
          >
            <img
              src={unsplash(c.image, 700)}
              alt={c.title}
              loading="lazy"
              className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent transition-opacity duration-500 group-hover:from-ink/95" />
            <span className="absolute inset-3 -z-10 border border-white/0 transition-all duration-500 group-hover:inset-4 group-hover:border-gold-light/60 sm:inset-4 sm:group-hover:inset-5" />
            <p className="hidden text-[0.65rem] tracking-[0.3em] text-gold-light uppercase sm:block">{c.subtitle}</p>
            <h3 className="mt-1 font-display text-xl leading-tight font-medium text-white sm:text-3xl">{c.title}</h3>
            <span className="mt-3 inline-flex w-fit items-center gap-1.5 border-b border-gold-light/70 pb-1 text-[0.65rem] tracking-[0.2em] text-white uppercase transition-all group-hover:gap-3 group-hover:border-white sm:mt-4 sm:text-xs">
              Shop Now <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
