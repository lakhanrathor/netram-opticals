import { business } from '../config/business.js'

// Every builder returns null when the detail it needs isn't verified yet,
// so the UI can render a disabled action instead of a dead link.

export function whatsappUrl(message, number = business.whatsappNumber) {
  const digits = String(number ?? '').replace(/\D/g, '')
  if (digits.length < 10) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export const productMessage = (name) =>
  `Hello ${business.name}, I am interested in ${name}. Please share more details.`

export const generalMessage = () => `Hello ${business.name}, I would like to know more about your eyewear.`

export function telUrl(phone = business.phone) {
  const digits = String(phone ?? '').replace(/[^\d+]/g, '')
  return digits.replace('+', '').length >= 10 ? `tel:${digits}` : null
}

export const directionsUrl = () =>
  business.mapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.mapsQuery)}`

export const mapEmbedUrl = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&output=embed`

export const fullAddress = () => {
  const a = business.address
  return [a.line1, a.area, a.city, a.state, a.postalCode].filter(Boolean).join(', ')
}
