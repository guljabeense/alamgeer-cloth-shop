import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag, X, MapPin } from 'lucide-react'
import Logo from './Logo'
import { useCart } from '../context/useCart'
import { SITE } from '../config/site'

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Men', to: '/products?gender=men' },
  { label: 'Women', to: '/products?gender=women' },
  { label: 'New Arrivals', to: '/products?new=1' },
  { label: 'Collections', to: '/#collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

// Works out which nav item matches the current URL (query strings included).
function useActiveLink() {
  const { pathname, search, hash } = useLocation()
  const params = new URLSearchParams(search)
  return (to) => {
    const url = new URL(to, 'http://x')
    if (url.hash) return pathname === url.pathname && hash === url.hash
    if (url.pathname !== pathname) return false
    if (url.pathname === '/') return !hash
    if (url.pathname !== '/products') return true
    const want = new URLSearchParams(url.search)
    if (want.get('new')) return params.get('new') === '1'
    if (want.get('gender')) return params.get('gender') === want.get('gender') && !params.get('new')
    return false
  }
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { count, openCart } = useCart()
  const location = useLocation()
  const isActive = useActiveLink()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [location])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const linkClass = (to) =>
    `relative py-1 text-[0.72rem] font-medium tracking-[0.18em] uppercase transition-colors duration-300 hover:text-gold after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${
      isActive(to) ? 'text-gold after:w-full' : 'text-ink after:w-0'
    }`

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-ink text-[0.68rem] tracking-[0.2em] text-sand uppercase sm:block">
        <div className="container-x flex h-9 items-center justify-between">
          <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-gold" /> {SITE.address.line1}, {SITE.address.city}, {SITE.address.region}</span>
          <a href={`tel:${SITE.phoneLink}`} className="transition-colors hover:text-gold">{SITE.phoneDisplay}</a>
        </div>
      </div>

      <nav className={`border-b transition-all duration-300 ${scrolled ? 'border-sand/70 bg-ivory/90 shadow-sm backdrop-blur-md' : 'border-transparent bg-ivory'}`}>
        <div className="container-x flex h-[72px] items-center justify-between gap-4 lg:h-20">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="-ml-2 flex h-11 w-11 cursor-pointer items-center justify-center text-ink transition-colors hover:text-gold lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="h-6 w-6" />
          </button>

          <Logo />

          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className={linkClass(l.to)}>{l.label}</Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={openCart}
            className="relative -mr-2 flex h-11 w-11 cursor-pointer items-center justify-center text-ink transition-colors hover:text-gold"
            aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
          >
            <ShoppingBag className="h-6 w-6" strokeWidth={1.6} />
            <span
              key={count}
              className={`absolute top-1 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[0.65rem] font-semibold text-white transition-transform ${count ? 'scale-100 animate-[fade-up_0.4s_ease]' : 'scale-0'}`}
            >
              {count}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`} />
        <div className={`absolute inset-y-0 left-0 flex w-[84%] max-w-sm flex-col bg-ivory shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-center justify-between border-b border-sand px-6 py-5">
            <Logo />
            <button type="button" onClick={() => setOpen(false)} className="flex h-10 w-10 cursor-pointer items-center justify-center hover:text-gold" aria-label="Close menu" tabIndex={open ? 0 : -1}>
              <X className="h-6 w-6" />
            </button>
          </div>
          <ul className="flex-1 overflow-y-auto px-6 py-4">
            {NAV_LINKS.map((l, i) => (
              <li key={l.label} style={{ transitionDelay: open ? `${80 + i * 40}ms` : '0ms' }} className={`transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
                <NavLink
                  to={l.to}
                  tabIndex={open ? 0 : -1}
                  className={`flex items-center justify-between border-b border-sand/60 py-4 font-display text-2xl transition-colors hover:text-gold ${isActive(l.to) ? 'text-gold' : 'text-ink'}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="border-t border-sand px-6 py-5 text-sm text-taupe">
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> {SITE.address.line1}, {SITE.address.city}</p>
            <a href={`tel:${SITE.phoneLink}`} tabIndex={open ? 0 : -1} className="mt-2 block hover:text-gold">{SITE.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </header>
  )
}
