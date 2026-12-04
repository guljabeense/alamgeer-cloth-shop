import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Ornament } from '../components/SectionHeading'
import { SHOP_PHOTOS } from '../data/products'
import { SITE, fullAddress } from '../config/site'

export default function About() {
  return (
    <>
      <PageHeader eyebrow="Our Story" title="About Us" crumbs={[{ label: 'About Us' }]} />

      <section className="container-x grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -top-4 -left-4 h-full w-full border border-gold/50 sm:-top-6 sm:-left-6" />
          <div className="relative aspect-[4/5] overflow-hidden bg-beige">
            <img src="/images/shop/shop-front.jpg" alt="Alamgeer Cloth Shop front at NLI Market, Gilgit" className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
          </div>
          <div className="absolute -right-3 -bottom-6 w-40 bg-ink p-5 text-center sm:-right-8 sm:w-48">
            <MapPin className="mx-auto h-5 w-5 text-gold" />
            <p className="mt-2 font-display text-lg leading-tight text-white">NLI Market</p>
            <p className="text-[0.65rem] tracking-[0.25em] text-sand uppercase">Gilgit</p>
          </div>
        </div>

        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-3 font-display text-4xl leading-tight font-medium sm:text-5xl">About Alamgeer Cloth Shop</h2>
          <Ornament className="mt-6" />
          <p className="mt-6 text-lg leading-relaxed text-charcoal/85">
            Alamgeer Cloth Shop is located in NLI Market, Gilgit. We aim to provide customers with quality clothing, stylish collections, and a pleasant shopping experience. Visit us to explore clothing options for different occasions and seasons.
          </p>
          <div className="mt-8 border-l-2 border-gold bg-beige/60 px-5 py-4 text-sm text-taupe">
            <p className="font-medium text-ink">{SITE.name}</p>
            <p>{fullAddress()}</p>
            {SITE.hours.map((h) => (
              <p key={h.days} className="mt-1"><span className="text-ink">{h.days}:</span> {h.time}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/products" className="btn-dark">Explore Our Collection</Link>
            <Link to="/contact" className="btn-outline-dark">Contact Us</Link>
          </div>
        </div>
      </section>

      <section className="container-x pb-20 sm:pb-28">
        <div className="grid items-center overflow-hidden bg-ink lg:grid-cols-[1.4fr_1fr]">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src="/images/shop/in-the-shop.jpg"
              alt="Inside Alamgeer Cloth Shop, in front of shelves of fabric"
              loading="lazy"
              className="h-full w-full object-cover object-[50%_40%] transition-transform duration-1000 hover:scale-105"
            />
          </div>
          <div className="px-6 py-10 sm:px-10 lg:py-0">
            <p className="eyebrow text-gold-light">Welcome</p>
            <h2 className="mt-3 font-display text-3xl leading-tight font-medium text-white sm:text-4xl">Come and visit us in store</h2>
            <p className="mt-4 text-sm leading-relaxed text-sand">
              We look forward to welcoming you at NLI Market and helping you find the right outfit for every occasion and season.
            </p>
            <Link to="/contact" className="btn-gold mt-8">Find Us</Link>
          </div>
        </div>
      </section>

      <section className="border-t border-sand bg-beige/40 py-16 sm:py-20">
        <div className="container-x">
          <p className="eyebrow text-center">A look inside</p>
          <h2 className="mt-3 text-center font-display text-3xl font-medium sm:text-4xl">Our Shop at NLI Market</h2>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {SHOP_PHOTOS.map((p) => (
              <figure key={p.src} className="group overflow-hidden bg-sand">
                <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                <figcaption className="bg-ivory px-3 py-2.5 text-center text-xs tracking-[0.15em] text-taupe uppercase">{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
