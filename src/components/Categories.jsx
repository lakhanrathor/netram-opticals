import { ArrowUpRight } from 'lucide-react'
import { categories } from '../data/catalog.js'
import { Photo, Reveal, SectionHead } from './ui.jsx'

export default function Categories({ onPick }) {
  return (
    <section id="categories" aria-labelledby="cat-title" className="bg-paper py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead eyebrow="Shop by category" title={<span id="cat-title">Find your kind of frame</span>} />
          <Reveal>
            <p className="max-w-xs text-sm text-muted">Pick a category to jump to the collection, filtered.</p>
          </Reveal>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.08}>
              <button
                type="button"
                onClick={() => onPick(c.id)}
                className="group block w-full text-left"
              >
                <Photo
                  src={c.image}
                  alt={c.alt}
                  position={c.position}
                  className="aspect-[3/4] border border-line"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
                <span className="mt-4 flex items-start justify-between gap-3">
                  <span>
                    <span className="block font-display text-2xl leading-tight sm:text-[1.7rem]">{c.name}</span>
                    <span className="mt-1.5 hidden text-sm text-muted sm:block">{c.blurb}</span>
                  </span>
                  <ArrowUpRight
                    className="mt-1 size-5 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
