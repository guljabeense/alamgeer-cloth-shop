import { Link } from 'react-router-dom'
import { ArrowRight, MapPin } from 'lucide-react'
import { unsplash } from '../data/products'
import MountainLine from './MountainLine'

const HERO_IMAGE = 'photo-1734418038517-ffc3a6a6751f'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <img
        src={unsplash(HERO_IMAGE, 1800)}
        srcSet={`${unsplash(HERO_IMAGE, 800)} 800w, ${unsplash(HERO_IMAGE, 1400)} 1400w, ${unsplash(HERO_IMAGE, 2000)} 2000w`}
        sizes="100vw"
        alt="Man wearing a white shalwar kameez"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full animate-slow-zoom object-cover object-[60%_25%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      <div className="pattern-diamond absolute inset-y-0 left-0 -z-10 w-1/2 text-white/[0.035]" />

      <div className="container-x flex min-h-[calc(100svh-72px)] flex-col justify-center py-24 sm:min-h-[640px] lg:min-h-[calc(100vh-116px)] lg:max-h-[860px]">
        <div className="max-w-2xl">
          <p className="eyebrow flex animate-fade-up items-center gap-3 text-gold-light">
            <span className="h-px w-10 bg-gold-light" /> NLI Market · Gilgit
          </p>
          <h1 className="mt-6 animate-fade-up font-display text-[2.9rem] leading-[0.98] font-medium text-white [animation-delay:120ms] sm:text-7xl lg:text-[5.4rem]">
            Discover Your Style <span className="block italic text-gold-light">with Alamgeer</span>
          </h1>
          <p className="mt-6 max-w-lg animate-fade-up text-base leading-relaxed font-light text-sand [animation-delay:240ms] sm:text-lg">
            Quality Fashion, Timeless Style, and Elegance in Every Outfit.
          </p>
          <div className="mt-10 flex animate-fade-up flex-col gap-4 [animation-delay:360ms] sm:flex-row">
            <Link to="/#collections" className="btn-gold group">
              Explore Collection <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/products" className="btn-outline-light">Shop Now</Link>
          </div>
        </div>
      </div>

      <div className="absolute right-6 bottom-24 hidden items-center gap-2 text-[0.65rem] tracking-[0.3em] text-sand uppercase [writing-mode:vertical-rl] lg:flex">
        <MapPin className="h-3.5 w-3.5 rotate-90 text-gold" /> Gilgit-Baltistan, Pakistan
      </div>
      <MountainLine className="absolute inset-x-0 -bottom-px h-12 w-full text-ivory sm:h-20" />
    </section>
  )
}
