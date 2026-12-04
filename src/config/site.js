// ─────────────────────────────────────────────────────────────
//  SHOP DETAILS — edit this one file to update contact info
//  everywhere on the site (navbar, footer, contact page, etc.).
//  Source: the shop's Google Maps listing and signboard.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Alamgeer Cloth Shop',
  shortName: 'Alamgeer',
  // Name painted on the shop's signboard.
  signboardName: 'Alamgeer Cloth & Boutique Center',

  address: {
    shop: 'Shop #205–206, Sana Khan Block',
    line1: 'NLI Market',
    city: 'Gilgit',
    postcode: '15100',
    region: 'Gilgit-Baltistan',
    country: 'Pakistan',
  },

  // Main number (also the WhatsApp number shown on the signboard).
  phoneDisplay: '+92 312 9736555',
  phoneLink: '+923129736555',
  // Second number shown on the signboard.
  phone2Display: '+92 321 8646934',
  phone2Link: '+923218646934',

  // International format, digits only (no +, spaces or dashes).
  whatsappNumber: '923129736555',
  whatsappMessage: 'Hello Alamgeer Cloth Shop, I would like to ask about your collection.',

  hours: [
    { days: 'Saturday – Thursday', time: '9:00 AM – 8:00 PM' },
    { days: 'Friday', time: 'Closed' },
  ],

  // PLACEHOLDER — replace with the shop's real social pages.
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
  },

  // Opens the shop's own Google Maps listing.
  mapsLink:
    'https://www.google.com/maps/place/Alamgeer+Cloth+house/@35.9228209,74.3124609,17z/data=!4m6!3m5!1s0x38e6375621de1bab:0xc412317f379e9ce8!8m2!3d35.9228209!4d74.3124609!16s%2Fg%2F11yw26qbpd',

  // Map shown on the Contact page (shop coordinates). Leave empty to show a placeholder.
  mapEmbedUrl: 'https://maps.google.com/maps?q=35.9228209,74.3124609&z=17&output=embed',
}

export const fullAddress = () =>
  `${SITE.address.shop}, ${SITE.address.line1}, ${SITE.address.city} ${SITE.address.postcode}, ${SITE.address.region}, ${SITE.address.country}`

export const whatsappLink = (message = SITE.whatsappMessage) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
