import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, MessageCircle } from 'lucide-react'
import { business } from '../config/business.js'
import { whatsappUrl, generalMessage } from '../lib/links.js'
import { Action } from './ui.jsx'

export const navLinks = [
  { href: '#top', label: 'Home' },
  { href: '#collections', label: 'Collections' },
  { href: '#about', label: 'About Us' },
  { href: '#visit', label: 'Contact' },
]

export function Wordmark({ light = false }) {
  return (
    <a href="#top" className={`group inline-flex items-baseline gap-2 ${light ? 'text-paper' : 'text-ink'}`}>
      <span className="font-display text-[1.65rem] font-semibold leading-none tracking-tight">Netram</span>
      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] opacity-70">Opticals</span>
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const wa = whatsappUrl(generalMessage())

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? 'border-b border-line bg-ivory/95 backdrop-blur-sm' : 'border-b border-transparent bg-ivory'
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Wordmark />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-underline text-sm text-ink-soft transition-colors hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Action
            href={wa}
            external
            pendingLabel="WhatsApp number to be confirmed"
            className="btn-olive hidden !min-h-10 !px-5 sm:inline-flex"
          >
            <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
          </Action>
          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-ivory md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="container-x divide-y divide-line">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="display block py-5 text-3xl">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="container-x mt-8">
              <Action
                href={wa}
                external
                pendingLabel="WhatsApp number to be confirmed"
                className="btn-olive w-full"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> Enquire on WhatsApp
              </Action>
              <p className="mt-6 text-sm text-muted">
                {business.name} · {business.address.area}, {business.address.city}
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
