import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X, Plus } from 'lucide-react'
import { business } from '../config/business.js'
import { categories, products } from '../data/catalog.js'
import { whatsappUrl, productMessage, generalMessage } from '../lib/links.js'
import { Action, Photo, SectionHead } from './ui.jsx'

const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]))
const filters = [{ id: 'all', name: 'All' }, ...categories]
const WA_PENDING = 'WhatsApp number to be confirmed'

function DemoTag() {
  if (!business.reviewMode) return null
  return (
    <span className="absolute left-3 top-3 bg-paper/90 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted">
      Sample
    </span>
  )
}

function ProductCard({ product, onOpen }) {
  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onOpen(product)}
        className="relative block text-left"
        aria-label={`View details: ${product.name}`}
      >
        <Photo src={product.image} alt={product.alt} className="aspect-[4/5]" sizes="(min-width: 1024px) 30vw, 50vw" />
        <DemoTag />
        <span className="absolute bottom-3 right-3 grid size-9 place-items-center bg-paper/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <Plus className="size-4" aria-hidden="true" />
        </span>
      </button>
      <div className="flex flex-1 flex-col border-b border-line pb-5 pt-4">
        <p className="eyebrow !text-[0.62rem]">{catName[product.category]}</p>
        <h3 className="mt-1.5 font-display text-[1.45rem] leading-tight">{product.name}</h3>
        {product.brand && <p className="text-sm text-muted">{product.brand}</p>}
        {product.price && <p className="mt-1 text-sm font-semibold">{product.price}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Action
            href={whatsappUrl(productMessage(product.name))}
            external
            pendingLabel={WA_PENDING}
            className="btn-line !min-h-10 !px-4 !text-[0.7rem]"
          >
            <MessageCircle className="size-3.5" aria-hidden="true" /> Enquire
          </Action>
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="link-underline text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft"
          >
            Details
          </button>
        </div>
      </div>
    </article>
  )
}

function ProductDialog({ product, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (product && !d.open) d.showModal()
    if (!product && d.open) d.close()
  }, [product])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="product-title"
      className="m-auto max-h-[92dvh] w-[min(960px,94vw)] overflow-y-auto bg-paper p-0 text-ink"
    >
      {product && (
        <div className="relative grid md:grid-cols-2">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-10 grid size-11 place-items-center bg-paper/90 text-ink-soft hover:text-ink"
            aria-label="Close details"
          >
            <X className="size-5" />
          </button>
          <div className="relative">
            <Photo eager src={product.image} alt={product.alt} className="aspect-[4/3] md:h-full md:aspect-auto md:min-h-[520px]" />
            <DemoTag />
          </div>
          <div className="relative flex flex-col p-7 sm:p-10">
            <p className="eyebrow">{catName[product.category]}</p>
            <h3 id="product-title" className="display mt-3 text-4xl sm:text-5xl">
              {product.name}
            </h3>
            {product.brand && <p className="mt-2 text-muted">{product.brand}</p>}
            <p className="mt-6 text-ink-soft">{product.details}</p>

            <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
              <div className="flex justify-between py-3">
                <dt className="text-muted">Price</dt>
                <dd>{product.price || 'Ask in store or on WhatsApp'}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-muted">Availability</dt>
                <dd>Please check with the store</dd>
              </div>
            </dl>

            {product.demo && business.reviewMode && (
              <p className="mt-6 border-l-2 border-olive/50 pl-3 text-xs leading-relaxed text-muted">
                Sample product, price and stock photography, shown for layout review. It will be replaced with the shop’s
                own inventory.
              </p>
            )}

            <div className="mt-auto pt-8">
              <Action
                href={whatsappUrl(productMessage(product.name))}
                external
                pendingLabel={WA_PENDING}
                className="btn-olive w-full"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> Enquire on WhatsApp
              </Action>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default function Collection({ filter, setFilter }) {
  const [active, setActive] = useState(null)
  const list = filter === 'all' ? products : products.filter((p) => p.category === filter)
  const count = (id) => (id === 'all' ? products.length : products.filter((p) => p.category === id).length)

  return (
    <section id="collections" aria-labelledby="col-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHead eyebrow="Featured collection" title={<span id="col-title">Picked for everyday wear</span>}>
          A first look at the kind of frames you’ll find in store.
          {business.reviewMode && ' Items marked “Sample” are placeholders until the shop’s own photos are added.'}
        </SectionHead>

        <div role="group" aria-label="Filter by category" className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                filter === f.id ? 'border-ink bg-ink text-paper' : 'border-line text-ink-soft hover:border-ink/60'
              }`}
            >
              {f.name} <span className="ml-1 opacity-60">{count(f.id)}</span>
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {list.length} {list.length === 1 ? 'item' : 'items'} shown
        </p>

        {list.length === 0 ? (
          <div className="mt-10 border border-dashed border-line px-6 py-16 text-center">
            <p className="display text-3xl">Nothing listed here yet</p>
            <p className="mx-auto mt-3 max-w-md text-ink-soft">
              We haven’t put {catName[filter]?.toLowerCase()} online yet. Ask us what’s in store.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Action href={whatsappUrl(generalMessage())} external pendingLabel={WA_PENDING} className="btn-olive">
                <MessageCircle className="size-4" aria-hidden="true" /> Ask on WhatsApp
              </Action>
              <button type="button" onClick={() => setFilter('all')} className="btn btn-line">
                View all
              </button>
            </div>
          </div>
        ) : (
          <motion.ul layout className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p) => (
                <motion.li
                  layout
                  key={p.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <ProductCard product={p} onOpen={setActive} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </div>
      <ProductDialog product={active} onClose={() => setActive(null)} />
    </section>
  )
}
