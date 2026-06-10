import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import './App.css'

import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import FeaturedWork from './components/FeaturedWork'
import Credentials from './components/Credentials'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Phaser pulls ~1.3MB into the bundle. React.lazy splits it into its own
// chunk; the IntersectionObserver wrapper holds the import back until the
// user scrolls within 400px of the section.
const EndlessRunner = lazy(() => import('./components/EndlessRunner'))

function EndlessRunnerPlaceholder() {
  // Matches the real EndlessRunner section's padding and inner spacing so
  // the swap on lazy-load does not cause a layout shift.
  return (
    <section id="play" className="bg-bg text-text pt-12 pb-24 md:pt-16 md:pb-28">
      <div className="mx-auto max-w-3xl px-6 md:px-8 text-center">
        <p className="font-mono text-sm font-medium uppercase tracking-[0.22em] text-text-muted">
          AN ASIDE
        </p>
        <h2 className="mt-2 font-display font-semibold leading-[1.2] tracking-normal text-text-heading text-[clamp(1.5rem,6vw,3.75rem)] whitespace-nowrap">
          <span className="text-accent" aria-hidden="true">$ </span>
          ./run
        </h2>
        <p className="mt-3 font-sans text-lg text-text-muted">Space or tap to jump. Don&apos;t get spiked.</p>
        <div
          className="mx-auto mt-8 aspect-[4/1] w-full max-w-[640px] rounded-xl bg-surface/40"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}

function LazyEndlessRunner() {
  const [shouldLoad, setShouldLoad] = useState(false)
  const sentinelRef = useRef(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px' },
    )
    if (sentinelRef.current) observer.observe(sentinelRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sentinelRef}>
      {shouldLoad ? (
        <Suspense fallback={<EndlessRunnerPlaceholder />}>
          <EndlessRunner />
        </Suspense>
      ) : (
        <EndlessRunnerPlaceholder />
      )}
    </div>
  )
}

function App() {
  return (
    <div className="app">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-medium focus:text-text-heading focus:shadow-lifted focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-bg"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main-content">
        <Hero />
        <About />
        <FeaturedWork />
        <LazyEndlessRunner />
        <Credentials />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
