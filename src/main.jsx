import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { business } from './config/business.js'
import App from './App.jsx'
import './index.css'

// LocalBusiness structured data, built only from verified (non-null) config values.
const a = business.address
const ld = {
  '@context': 'https://schema.org',
  '@type': 'Optician',
  name: business.name,
  address: {
    '@type': 'PostalAddress',
    streetAddress: [a.line1, a.area].filter(Boolean).join(', '),
    addressLocality: a.city,
    addressRegion: a.state,
    postalCode: a.postalCode ?? undefined,
    addressCountry: a.country,
  },
  telephone: business.phone ?? undefined,
  email: business.email ?? undefined,
  url: business.siteUrl ?? undefined,
  hasMap: business.mapsUrl ?? undefined,
  sameAs: Object.values(business.social).filter(Boolean),
}
const s = document.createElement('script')
s.type = 'application/ld+json'
s.textContent = JSON.stringify(ld)
document.head.appendChild(s)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
