import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Categories from './components/Categories.jsx'
import Collection from './components/Collection.jsx'
import { WhyChoose, Brands, About, Visit, Footer } from './components/Sections.jsx'

export default function App() {
  const [filter, setFilter] = useState('all')
  const pickCategory = (id) => {
    setFilter(id)
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Categories onPick={pickCategory} />
        <Collection filter={filter} setFilter={setFilter} />
        <WhyChoose />
        <Brands />
        <About />
        <Visit />
      </main>
      <Footer />
    </MotionConfig>
  )
}
