// Single source of truth for every business detail on the site.
// Anything left `null` / empty is treated as UNVERIFIED: the site shows it as
// "to be confirmed" in review mode and hides it in production mode.
// Fill these in only with details confirmed by the owner.

export const business = {
  name: 'Netram Opticals',
  tagline: 'See Better. Look Better.',

  // true  = owner-review build: shows "to be confirmed" notes and demo labels.
  // false = production: hides anything unverified. Flip only after the checklist in README.md.
  reviewMode: true,

  address: {
    line1: null, // e.g. shop number / building / road — VERIFY WITH OWNER
    area: 'BBD',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    postalCode: null, // VERIFY
    country: 'IN',
  },

  // Free-text Google Maps search used for the map and directions until the
  // owner shares the shop's exact Google Maps link.
  mapsQuery: 'Netram Opticals, BBD, Lucknow, Uttar Pradesh',
  mapsUrl: null, // paste the shop's own Google Maps share link here once verified

  // Digits only, with country code, no "+" or spaces. e.g. '919800000000'
  whatsappNumber: null,
  // Display + click-to-call. e.g. '+91 98000 00000'
  phone: null,
  email: null,

  // e.g. [{ days: 'Mon – Sat', time: '10:00 am – 9:00 pm' }, { days: 'Sun', time: 'Closed' }]
  hours: null,

  // e.g. { instagram: 'https://instagram.com/...', facebook: null }
  social: {},

  // Only brands the owner confirms are stocked. e.g. [{ name: 'Brand', logo: '/images/brands/brand.svg' }]
  brands: [],

  // Public site URL once deployed (used for canonical / structured data).
  siteUrl: null,

  // About copy. Replace with the owner's own words; do not add history that isn't verified.
  about: [
    'Netram Opticals is an eyewear store at BBD, Lucknow, for spectacles, frames, sunglasses and contact lenses.',
    'Come in, try frames on and take your time choosing. If you would rather ask first, send us a message on WhatsApp.',
  ],
}
