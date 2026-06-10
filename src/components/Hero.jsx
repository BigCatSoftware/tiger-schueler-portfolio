import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import TerminalWindow from './TerminalWindow'

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  return (
    <section id="hero" className="bg-bg text-text py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <TerminalWindow
            title="tiger@portfolio: ~"
            innerClassName="p-6 md:p-10"
            className="shadow-lifted"
          >
            <div className="grid items-center gap-10 md:grid-cols-[45%_55%] md:gap-12">
              {/* Text column */}
              <div className="order-1 md:order-2">
                {/* Mobile: portrait + kicker side by side; desktop: kicker alone */}
                <div className="flex items-center gap-4 md:block">
                  <motion.div variants={itemVariants} className="md:hidden shrink-0">
                    <TerminalWindow className="w-32">
                      <img
                        src="/tiger_graduation_square_crop.jpg"
                        alt="Tiger Schueler receiving his diploma at UW Tacoma graduation."
                        className="w-full"
                      />
                    </TerminalWindow>
                  </motion.div>
                  <motion.p
                    variants={itemVariants}
                    className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-text-muted"
                  >
                    <span className="mr-1 text-accent" aria-hidden="true">&gt;</span>
                    TIGER SCHUELER
                  </motion.p>
                </div>

                <motion.h1
                  variants={itemVariants}
                  className="mt-5 font-display font-bold leading-[1.2] tracking-normal text-text-heading text-[clamp(1.5rem,4.5vw,3.75rem)]"
                >
                  Building durable software that ships.
                  <span className="cursor-blink" aria-hidden="true" />
                </motion.h1>

                <motion.p
                  variants={itemVariants}
                  className="mt-6 font-sans text-base leading-[1.7] text-text-muted md:text-lg"
                >
                  Data Engineer at BNBuilders, Pacific Northwest.
                </motion.p>

                <motion.div
                  variants={itemVariants}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <a
                    href="#work"
                    className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-mono text-sm font-semibold text-surface shadow-soft transition hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    View Work
                    <ArrowRight
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-text-muted px-6 py-3 font-mono text-sm font-semibold text-text transition hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    Get In Touch
                  </a>
                </motion.div>
              </div>

              {/* Portrait column — desktop only */}
              <motion.div variants={itemVariants} className="order-2 md:order-1 hidden md:block">
                <TerminalWindow title="portrait.jpg" className="mx-auto max-w-[440px] md:mx-0">
                  <img
                    src="/tiger_graduation_square_crop.jpg"
                    alt="Tiger Schueler receiving his diploma at UW Tacoma graduation."
                    className="w-full"
                  />
                </TerminalWindow>
              </motion.div>
            </div>
          </TerminalWindow>
        </motion.div>
      </div>
    </section>
  )
}
