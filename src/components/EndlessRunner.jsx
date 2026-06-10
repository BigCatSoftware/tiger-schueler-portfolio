import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import Phaser from 'phaser'
import { motion } from 'framer-motion'
import { RunnerScene } from '../game/RunnerScene'

const CANVAS_W = 800
const CANVAS_H = 280

export default function EndlessRunner() {
  const containerRef = useRef(null)
  const gameRef      = useRef(null)

  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (!containerRef.current) return

    const scene = new RunnerScene({ reducedMotion })

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: containerRef.current,
      backgroundColor: 0xf8faf6,
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        width: CANVAS_W,
        height: CANVAS_H,
      },
      scene,
      pixelArt: true,
      antialias: false,
    })
    gameRef.current = game

    return () => {
      game.destroy(true)
      gameRef.current = null
    }
  }, [reducedMotion])

  return (
    <section id="play" className="bg-bg text-text pt-6 pb-24 md:pt-16 md:pb-28">
      <div className="mx-auto max-w-3xl px-6 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-sm font-medium uppercase tracking-[0.22em] text-text-muted">
            AN ASIDE
          </p>
          <h2 className="mt-2 font-display font-semibold leading-[1.2] tracking-normal text-text-heading text-[clamp(1.5rem,6vw,3.75rem)] whitespace-nowrap">
            <span className="text-accent" aria-hidden="true">$ </span>
            ./run
          </h2>
          <p className="mt-3 font-sans text-lg text-text-muted">Space or tap to jump. Don&apos;t get spiked.</p>
        </motion.div>

        <a
          href="#credentials"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:z-50 focus:-translate-x-1/2 focus:rounded-md focus:bg-bg focus:px-4 focus:py-2 focus:font-medium focus:text-text focus:shadow-lifted focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg"
        >
          Skip game
        </a>

        <div className="mx-auto mt-8 aspect-[20/7] w-full max-w-[640px]">
          <div
            ref={containerRef}
            className="h-full w-full overflow-hidden rounded-xl border border-border"
            role="application"
            aria-label="Endless runner game. Character jumps over spike obstacles. Space or tap to jump. Skip game link above moves focus past this section."
          />
        </div>

        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted" aria-hidden="true">
          space / tap to jump
        </p>
      </div>
    </section>
  )
}
