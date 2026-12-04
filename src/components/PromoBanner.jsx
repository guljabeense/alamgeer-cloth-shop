import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { unsplash } from '../data/products'
import { Ornament } from './SectionHeading'

const BANNER_IMAGE = 'photo-1654115380392-318a2409c244' // valley & mountains, Gilgit-Baltistan

export default function PromoBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
      <img
        src={unsplash(BANNER_IMAGE, 1800)}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/40 to-ink/80" />
      <div className="pattern-diamond absolute inset-0 -z-10 text-gold/[0.06]" />
      <div className="container-x flex flex-col items-center text-center">
        <p className="eyebrow text-gold-light">Alamgeer Cloth Shop</p>
        <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] font-medium text-white sm:text-6xl">
          Style That Speaks. <span className="italic text-gold-light">Quality That Lasts.</span>
        </h2>
        <Ornament className="mt-6" />
        <p className="mt-6 max-w-xl text-base font-light text-sand sm:text-lg">Visit Alamgeer Cloth Shop at NLI Market, Gilgit.</p>
        <Link to="/products" className="btn-gold group mt-10">
          Explore Our Collection <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
