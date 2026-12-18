import { MapPin, Phone, MessageCircle, Clock, Navigation, ExternalLink } from 'lucide-react'
import { business } from '../config/business.js'
import { whatsappUrl, generalMessage, telUrl, directionsUrl, mapEmbedUrl, fullAddress } from '../lib/links.js'
import { Action, Pending, Photo, Reveal, SectionHead } from './ui.jsx'
import { Wordmark, navLinks } from './Header.jsx'

const review = business.reviewMode

// Edit freely; keep every point something the owner can stand behind.
const strengths = [
  { title: 'Range to choose from', text: 'Slim metal rounds, bold acetate, classic browlines and sunglasses, all in one place.' },
  { title: 'Try before you decide', text: 'See the frames in person and try them on before you choose.' },
  { title: 'Help when you want it', text: 'Not sure what suits your face? Ask and we’ll help you narrow it down.' },
  { title: 'Right by BBD', text: 'Easy to reach for students, staff and families around BBD, Lucknow.' },
]

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="bg-olive-deep py-20 text-paper sm:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow !text-paper/60">Why Netram</p>
          <h2 id="why-title" className="display mt-4 text-4xl !text-paper sm:text-5xl">
            Choosing glasses should feel easy.
          </h2>
          {review && (
            <p className="mt-6 border-l border-paper/30 pl-3 text-xs text-paper/60">
              Review note: confirm each point with the owner before going live.
            </p>
          )}
        </Reveal>
        <ol className="grid gap-px bg-paper/15 sm:grid-cols-2 lg:col-span-8">
          {strengths.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="bg-olive-deep p-7 sm:p-9">
              <span className="font-display text-lg text-paper/50">0{i + 1}</span>
              <h3 className="mt-6 font-display text-[1.75rem] leading-tight">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Brands() {
  const { brands } = business
  if (!brands.length && !review) return null
  return (
    <section aria-labelledby="brands-title" className="border-b border-line py-16 sm:py-20">
      <div className="container-x">
        <p id="brands-title" className="eyebrow text-center">
          Brands at the store
        </p>
        {brands.length ? (
          <ul className="mt-10 grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((b) => (
              <li key={b.name} className="grid h-28 place-items-center border-b border-r border-line px-6">
                {b.logo ? (
                  <img src={b.logo} alt={b.name} loading="lazy" className="max-h-10 w-auto opacity-75 grayscale" />
                ) : (
                  <span className="font-display text-xl text-ink-soft">{b.name}</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mx-auto mt-6 max-w-lg border border-dashed border-line px-6 py-8 text-center text-sm text-muted">
            Brand logos will go here once the owner confirms which brands are stocked. Add them to{' '}
            <code className="text-ink-soft">brands</code> in <code className="text-ink-soft">src/config/business.js</code>.
            This section stays hidden on the live site until then.
          </p>
        )}
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper py-20 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="relative lg:col-span-6">
          <div className="grid grid-cols-5 items-end gap-4">
            <Photo
              src="/images/about.webp"
              alt="Woman in thin round eyeglasses and a floral blouse against a soft white backdrop"
              position="50% 20%"
              className="col-span-3 aspect-[3/4]"
            />
            <Photo
              src="/images/store.webp"
              alt="Sunglasses arranged on wooden shelves in an eyewear display"
              className="col-span-2 aspect-[3/5]"
            />
          </div>
          {review && (
            <p className="mt-3 text-xs text-muted">Representative images. Replace with photos of the shop.</p>
          )}
        </Reveal>
        <div className="lg:col-span-6">
          <SectionHead eyebrow="About us" title={<span id="about-title">An eyewear store at BBD, Lucknow</span>} />
          <Reveal delay={0.1} className="mt-6 space-y-4 text-ink-soft">
            {business.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.2} className="mt-9">
            <a href="#visit" className="btn btn-line">
              <MapPin className="size-4" aria-hidden="true" /> Find the store
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4 border-b border-line py-5">
      <Icon className="mt-0.5 size-5 shrink-0 text-olive" strokeWidth={1.5} aria-hidden="true" />
      <div>
        <p className="eyebrow !text-[0.62rem]">{label}</p>
        <div className="mt-1.5 text-ink">{children}</div>
      </div>
    </div>
  )
}

export function Visit() {
  const tel = telUrl()
  const wa = whatsappUrl(generalMessage())
  const { hours, phone } = business
  return (
    <section id="visit" aria-labelledby="visit-title" className="py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead eyebrow="Visit our store" title={<span id="visit-title">Come see us at BBD</span>}>
            Drop in to try frames on, or message us first and we’ll tell you what’s in stock.
          </SectionHead>

          <Reveal delay={0.1} className="mt-8 border-t border-line">
            <InfoRow icon={MapPin} label="Address">
              <address className="not-italic">
                {business.name}
                <br />
                {fullAddress()}
              </address>
              {review && !business.address.line1 && (
                <p className="mt-2">
                  <Pending>Exact address to be confirmed</Pending>
                </p>
              )}
            </InfoRow>
            {(hours?.length || review) && (
              <InfoRow icon={Clock} label="Store timings">
                {hours?.length ? (
                  <ul>
                    {hours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-8">
                        <span>{h.days}</span>
                        <span className="text-ink-soft">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <Pending>Timings to be confirmed</Pending>
                )}
              </InfoRow>
            )}
            {(tel || review) && (
              <InfoRow icon={Phone} label="Phone">
                {tel ? (
                  <a href={tel} className="link-underline">
                    {phone}
                  </a>
                ) : (
                  <Pending>Phone number to be confirmed</Pending>
                )}
              </InfoRow>
            )}
          </Reveal>

          <Reveal delay={0.2} className="mt-8 grid gap-3 sm:grid-cols-2">
            <Action href={wa} external pendingLabel="WhatsApp number to be confirmed" className="btn-olive">
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
            </Action>
            <Action href={tel} pendingLabel="Phone number to be confirmed" className="btn-dark">
              <Phone className="size-4" aria-hidden="true" /> Call the store
            </Action>
            <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-line sm:col-span-2">
              <Navigation className="size-4" aria-hidden="true" /> Get directions
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative h-full min-h-[360px] overflow-hidden border border-line bg-sand lg:min-h-[560px]">
            {/* Fallback under the iframe, visible if the map can't load (offline, blocked). */}
            <a
              href={directionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 grid place-content-center gap-2 text-center text-sm text-muted"
            >
              <MapPin className="mx-auto size-6" strokeWidth={1.5} aria-hidden="true" />
              Open in Google Maps <ExternalLink className="mx-auto size-3.5" aria-hidden="true" />
            </a>
            <iframe
              title={`Map showing ${business.name}, ${business.address.area}, ${business.address.city}`}
              src={mapEmbedUrl()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[0.95]"
            />
          </div>
          {review && !business.mapsUrl && (
            <p className="mt-3 text-xs text-muted">
              The map searches for “{business.mapsQuery}”. Check that the pin matches the shop, or add its exact Google Maps
              link as <code>mapsUrl</code>.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const wa = whatsappUrl(generalMessage())
  const tel = telUrl()
  const socials = Object.entries(business.social).filter(([, url]) => url)
  return (
    <footer className="bg-ink text-paper/80">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Wordmark light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">
            Eyeglasses, optical frames, sunglasses and contact lenses at {business.address.area},{' '}
            {business.address.city}.
          </p>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-7">
              <MessageCircle className="size-4" aria-hidden="true" /> Enquire on WhatsApp
            </a>
          )}
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="eyebrow !text-paper/45">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-underline hover:text-paper">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="eyebrow !text-paper/45">Store</p>
          <address className="mt-5 text-sm not-italic leading-relaxed">
            {business.name}
            <br />
            {fullAddress()}
          </address>
          <a href={directionsUrl()} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block text-sm text-paper">
            Get directions
          </a>
        </div>

        <div className="lg:col-span-2">
          <p className="eyebrow !text-paper/45">Contact</p>
          <ul className="mt-5 space-y-3 text-sm">
            {tel && (
              <li>
                <a href={tel} className="link-underline">{business.phone}</a>
              </li>
            )}
            {business.email && (
              <li>
                <a href={`mailto:${business.email}`} className="link-underline">{business.email}</a>
              </li>
            )}
            {socials.map(([key, url]) => {
              return (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 capitalize hover:text-paper">
                    <ExternalLink className="size-4" aria-hidden="true" /> {key}
                  </a>
                </li>
              )
            })}
            {!tel && !business.email && !socials.length && (
              <li className="text-paper/45">{review ? 'Contact details to be confirmed' : 'Visit us in store'}</li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs text-paper/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
          {review && <p>Review build · sample products and stock photography shown</p>}
        </div>
      </div>
    </footer>
  )
}
