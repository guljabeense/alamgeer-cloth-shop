import { useState } from 'react'
import { CheckCircle2, Clock, MapPin, Phone, Send, Store, ExternalLink } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { WhatsAppIcon } from '../components/SocialIcons'
import { SITE, fullAddress, whatsappLink } from '../config/site'

const EMPTY = { name: '', email: '', phone: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  const digits = v.phone.replace(/[\s\-()]/g, '')
  if (!digits) e.phone = 'Please enter your phone number.'
  else if (!/^\+?\d{10,13}$/.test(digits)) e.phone = 'Please enter a valid phone number, e.g. 0300 1234567.'
  if (v.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (touched[e.target.name]) setErrors(validate(next))
  }
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }))
    setErrors(validate(values))
  }
  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, phone: true, message: true })
    if (Object.keys(errs).length) {
      document.getElementById(`contact-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    // Demo only: nothing is sent anywhere.
    setSending(true)
    setTimeout(() => {
      setSending(false)
      setSent(true)
      setValues(EMPTY)
      setTouched({})
    }, 700)
  }

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange,
    onBlur,
    'aria-invalid': Boolean(touched[name] && errors[name]),
    'aria-describedby': touched[name] && errors[name] ? `contact-${name}-error` : undefined,
    className: `input ${touched[name] && errors[name] ? 'border-red-400 focus:border-red-500' : ''}`,
  })
  const Err = ({ name }) =>
    touched[name] && errors[name] ? <p id={`contact-${name}-error`} className="mt-1.5 text-xs text-red-700">{errors[name]}</p> : null

  return (
    <>
      <PageHeader eyebrow="Get in touch" title="Contact Us" subtitle="Have a question about our collection? Visit the shop, call, message us on WhatsApp or send us a note below." crumbs={[{ label: 'Contact' }]} />

      <section className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        {/* Details */}
        <div>
          <h2 className="font-display text-3xl font-medium sm:text-4xl">Visit Our Shop</h2>
          <ul className="mt-8 space-y-6">
            <InfoRow Icon={Store} title="Shop">{SITE.name}</InfoRow>
            <InfoRow Icon={MapPin} title="Address">{fullAddress()}</InfoRow>
            <InfoRow Icon={Phone} title="Phone">
              <a href={`tel:${SITE.phoneLink}`} className="block hover:text-gold">{SITE.phoneDisplay}</a>
              <a href={`tel:${SITE.phone2Link}`} className="mt-1 block hover:text-gold">{SITE.phone2Display}</a>
            </InfoRow>
            <InfoRow Icon={Clock} title="Opening Hours">
              {SITE.hours.map((h) => (
                <span key={h.days} className="block"><span className="text-taupe">{h.days}:</span> {h.time}</span>
              ))}
            </InfoRow>
          </ul>

          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn mt-8 w-full bg-[#1f7a4d] text-white hover:bg-[#17603c] sm:w-auto">
            <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
          </a>

          {/* Map */}
          <div className="mt-10 overflow-hidden border border-sand">
            {SITE.mapEmbedUrl ? (
              <>
                <iframe title="Map to Alamgeer Cloth Shop" src={SITE.mapEmbedUrl} className="block h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                <a href={SITE.mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 bg-beige py-3 text-xs tracking-[0.2em] uppercase hover:text-gold">
                  Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </>
            ) : (
              <div className="relative flex h-72 flex-col items-center justify-center bg-beige text-center">
                <div className="pattern-diamond absolute inset-0 text-gold/10" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-ink text-gold-light shadow-lg">
                  <MapPin className="h-6 w-6" />
                </div>
                <p className="relative mt-4 font-display text-xl">NLI Market, Gilgit</p>
                <p className="relative text-xs tracking-wider text-taupe uppercase">Google Map placeholder</p>
                <a href={SITE.mapsLink} target="_blank" rel="noopener noreferrer" className="relative mt-4 inline-flex items-center gap-1.5 text-xs tracking-[0.2em] uppercase underline underline-offset-4 hover:text-gold">
                  Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-6 shadow-[0_20px_60px_-30px_rgba(15,14,12,0.25)] sm:p-10">
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
              <CheckCircle2 className="h-14 w-14 text-gold" strokeWidth={1.3} />
              <h2 className="mt-5 font-display text-3xl font-medium">Thank you!</h2>
              <p className="mt-3 max-w-sm text-taupe">Your message has been received. We'll get back to you soon.</p>
              <p className="mt-2 text-xs text-taupe/80">(Demo only: messages are not sent anywhere yet.)</p>
              <button type="button" onClick={() => setSent(false)} className="btn-outline-dark mt-8">Send another message</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h2 className="font-display text-3xl font-medium">Send a Message</h2>
              <p className="mt-2 text-sm text-taupe">All fields are required.</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs tracking-[0.15em] uppercase">Name</label>
                  <input type="text" autoComplete="name" placeholder="Your full name" {...field('name')} />
                  <Err name="name" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs tracking-[0.15em] uppercase">Email</label>
                  <input type="email" autoComplete="email" placeholder="you@example.com" {...field('email')} />
                  <Err name="email" />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs tracking-[0.15em] uppercase">Phone</label>
                  <input type="tel" autoComplete="tel" placeholder="0300 1234567" {...field('phone')} />
                  <Err name="phone" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs tracking-[0.15em] uppercase">Message</label>
                  <textarea rows={5} placeholder="How can we help you?" {...field('message')} className={`${field('message').className} resize-y`} />
                  <Err name="message" />
                </div>
              </div>
              <button type="submit" disabled={sending} className="btn-dark mt-8 w-full sm:w-auto">
                {sending ? 'Sending…' : <>Send Message <Send className="h-4 w-4" /></>}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

function InfoRow({ Icon, title, children }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold">
        <Icon className="h-5 w-5" strokeWidth={1.5} />
      </span>
      <div>
        <p className="text-[0.68rem] tracking-[0.25em] text-taupe uppercase">{title}</p>
        <div className="mt-1 text-ink">{children}</div>
      </div>
    </li>
  )
}
