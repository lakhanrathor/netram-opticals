import { useState } from 'react'
import { motion } from 'framer-motion'
import { Glasses } from 'lucide-react'
import { business } from '../config/business.js'

// Renders a real link when `href` exists; otherwise a visibly disabled
// placeholder, so an unverified number never becomes a dead button.
export function Action({ href, pendingLabel, className = '', children, external, ...rest }) {
  if (!href) {
    if (!business.reviewMode) return null // production: never ship a dead button
    return (
      <span className={`btn ${className}`} aria-disabled="true" title={pendingLabel} role="link">
        {children}
        <span className="sr-only">: {pendingLabel}</span>
      </span>
    )
  }
  return (
    <a
      href={href}
      className={`btn ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

// Image with a quiet loading tone and a graceful fallback if the file fails.
export function Photo({ src, alt, className = '', position, eager, sizes }) {
  const [state, setState] = useState('loading')
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {state === 'error' ? (
        <div className="absolute inset-0 grid place-items-center text-muted" role="img" aria-label={alt}>
          <Glasses strokeWidth={1.2} className="size-10" aria-hidden="true" />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={eager ? 'high' : undefined}
          onLoad={() => setState('ready')}
          onError={() => setState('error')}
          style={position ? { objectPosition: position } : undefined}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out ${
            state === 'ready' ? 'opacity-100' : 'opacity-0'
          } group-hover:scale-[1.03]`}
        />
      )}
    </div>
  )
}

export function SectionHead({ eyebrow, title, children, align = 'left' }) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display mt-4 text-4xl sm:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-ink-soft">{children}</p>}
    </Reveal>
  )
}

export const Pending = ({ children }) => (
  <span className="inline-block border border-dashed border-muted/60 px-2 py-0.5 text-xs text-muted">{children}</span>
)
