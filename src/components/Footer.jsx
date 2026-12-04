import { Link } from 'react-router-dom'
import { Clock, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import SocialIcons, { WhatsAppIcon } from './SocialIcons'
import MountainLine from './MountainLine'
import { SITE, fullAddress, whatsappLink } from '../config/site'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/products' },
  { label: 'New Arrivals', to: '/products?new=1' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const CATEGORY_LINKS = [
  { label: "Men's Clothing", to: '/products?gender=men' },
  { label: "Women's Clothing", to: '/products?gender=women' },
  { label: 'Traditional Wear', to: '/products?category=traditional' },
  { label: 'Winter Collection', to: '/products?category=winter' },
  { label: 'Casual Wear', to: '/products?category=casual' },
  { label: 'Formal Wear', to: '/products?category=formal' },
]

function Column({ title, children }) {
  return (
    <div>
      <h3 className="text-[0.7rem] font-medium tracking-[0.3em] text-gold-light uppercase">{title}</h3>
      <div className="mt-5">{children}</div>
    </div>
  )
}

const linkCls = 'text-sm text-sand/80 transition-all duration-300 hover:pl-1 hover:text-gold-light'

export default function Footer() {
  return (
    <footer className="relative bg-ink text-sand">
      <MountainLine className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-8 w-full text-ink sm:h-12" />
      <div className="container-x grid gap-12 pt-16 pb-14 sm:pt-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
        <div>
          <Logo light />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-sand/75">
            Quality clothing, stylish collections and a pleasant shopping experience at NLI Market, Gilgit.
          </p>
          <SocialIcons className="mt-6" itemClass="border-white/20 text-sand" />
        </div>

        <Column title="Quick Links">
          <ul className="space-y-3">
            {QUICK_LINKS.map((l) => (
              <li key={l.label}><Link to={l.to} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </Column>

        <Column title="Categories">
          <ul className="space-y-3">
            {CATEGORY_LINKS.map((l) => (
              <li key={l.label}><Link to={l.to} className={linkCls}>{l.label}</Link></li>
            ))}
          </ul>
        </Column>

        <Column title="Visit Us">
          <ul className="space-y-4 text-sm">
            <li>
              <a href={SITE.mapsLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-sand/80 transition-colors hover:text-gold-light">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span><span className="block text-white">{SITE.name}</span>{fullAddress()}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phoneLink}`} className="flex items-center gap-3 text-sand/80 transition-colors hover:text-gold-light">
                <Phone className="h-4 w-4 shrink-0 text-gold" /> {SITE.phoneDisplay}
              </a>
              <a href={`tel:${SITE.phone2Link}`} className="mt-2 flex items-center gap-3 pl-7 text-sand/80 transition-colors hover:text-gold-light">
                {SITE.phone2Display}
              </a>
            </li>
            <li className="flex gap-3 text-sand/80">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                {SITE.hours.map((h) => (
                  <span key={h.days} className="block">{h.days}: {h.time}</span>
                ))}
              </span>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sand/80 transition-colors hover:text-gold-light">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" /> WhatsApp us
              </a>
            </li>
          </ul>
        </Column>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-sand/60 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>NLI Market · Gilgit · Gilgit-Baltistan · Pakistan</p>
        </div>
      </div>
    </footer>
  )
}
