import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { WhatsAppIcon } from './SocialIcons'
import { SHOP_PHOTOS } from '../data/products'
import { SITE, fullAddress, whatsappLink } from '../config/site'

// "Visit our shop" section with real photos of the store.
export default function ShopShowcase() {
  return (
    <section id="our-shop" className="bg-beige/50 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Visit us"
          title="Inside Our Shop"
          subtitle="Come and see our collection in person at NLI Market, Gilgit: ready-to-wear suits, embroidered velvet and shelves of unstitched fabric."
        />

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {SHOP_PHOTOS.map((p) => (
            <figure key={p.src} className="group relative overflow-hidden bg-sand">
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-[3/4] h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent px-4 pt-10 pb-3 font-display text-lg text-white sm:text-xl">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 grid gap-px overflow-hidden border border-sand bg-sand md:grid-cols-3">
          <div className="flex gap-4 bg-ivory p-6">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="text-[0.68rem] tracking-[0.25em] text-taupe uppercase">Address</p>
              <p className="mt-1 text-sm leading-relaxed">{fullAddress()}</p>
            </div>
          </div>
          <div className="flex gap-4 bg-ivory p-6">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="text-[0.68rem] tracking-[0.25em] text-taupe uppercase">Opening hours</p>
              {SITE.hours.map((h) => (
                <p key={h.days} className="mt-1 text-sm">
                  <span className="text-taupe">{h.days}:</span> {h.time}
                </p>
              ))}
            </div>
          </div>
          <div className="flex gap-4 bg-ivory p-6">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
            <div>
              <p className="text-[0.68rem] tracking-[0.25em] text-taupe uppercase">Call us</p>
              <a href={`tel:${SITE.phoneLink}`} className="mt-1 block text-sm hover:text-gold">{SITE.phoneDisplay}</a>
              <a href={`tel:${SITE.phone2Link}`} className="mt-1 block text-sm hover:text-gold">{SITE.phone2Display}</a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={SITE.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-dark">
            <Navigation className="h-4 w-4" /> Get Directions
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f7a4d] text-white hover:bg-[#17603c]">
            <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
