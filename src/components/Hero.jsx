import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { business } from '../config/business.js'
import { Photo } from './ui.jsx'

const rise = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const { area, city } = business.address
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-x-clip bg-ivory">
      <div className="container-x grid gap-10 pb-14 pt-10 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:gap-0 lg:py-0">
        <div className="flex flex-col justify-center lg:col-span-5 lg:py-16 lg:pr-12">
          <motion.p {...rise(0.05)} className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-muted/60" aria-hidden="true" />
            Eyewear · {area}, {city}
          </motion.p>
          <motion.h1
            id="hero-title"
            {...rise(0.15)}
            className="display mt-6 text-[3.4rem] sm:text-7xl lg:text-[5.4rem] xl:text-[6.2rem]"
          >
            See Better.
            <br />
            <em className="font-medium text-olive">Look Better.</em>
          </motion.h1>
          <motion.p {...rise(0.3)} className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-ink-soft">
            Find eyewear that suits your face, your style and the way you see. Browse spectacles, frames and
            sunglasses here, then come to the store and try them on.
          </motion.p>
          <motion.div {...rise(0.42)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#collections" className="btn btn-dark group">
              Explore Collection
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a href="#visit" className="btn btn-line">
              <MapPin className="size-4" aria-hidden="true" /> Visit Our Store
            </a>
          </motion.div>
        </div>

        <motion.div
          className="relative lg:col-span-7 lg:-mr-10 xl:mr-[calc((1240px-100vw)/2-2.5rem)]"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Photo
            eager
            src="/images/hero.webp"
            alt="Woman in dark red round eyeglasses and a cream lace top against a warm beige backdrop"
            position="66% 30%"
            className="aspect-[4/5] sm:aspect-[5/4] lg:absolute lg:inset-0 lg:aspect-auto"
          />
          <p className="absolute bottom-4 left-4 bg-ivory/90 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            Frames · Lenses · Sunglasses
          </p>
        </motion.div>
      </div>
    </section>
  )
}
