import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const PILLARS = [
  { n: '01', name: 'Discipline', sub: 'The unwavering foundation of all progress' },
  { n: '02', name: 'Precision', sub: 'Every rep, every macro — engineered to matter' },
  { n: '03', name: 'Evolution', sub: 'Stagnation is a choice. Never choose it' },
  { n: '04', name: 'Obsession', sub: 'Controlled, directed, and absolutely intentional' },
  { n: '05', name: 'Ascension', sub: 'Beyond the version of you that exists today' },
]

const fadeUp = { hidden: { opacity: 0, y: 36 }, visible: (d = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: d, ease: [0.16, 1, 0.3, 1] } }) }

export default function Philosophy() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <section className="section-wrap" id="philosophy" ref={ref}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', left: '-10px' }}>01</div>
        <div className="phil-grid">
          <div>
            <motion.div className="label" custom={0} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              The Philosophy
            </motion.div>
            <motion.div className="phil-quote" custom={0.15} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'} style={{ marginTop: 16 }}>
              <span className="accent">EVOLVE</span><br />
              <span className="outline">OR</span><br />
              REPEAT
            </motion.div>
            <motion.p className="phil-body" custom={0.3} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              Most people cycle through the same results because they use the same methods. IRON ASCENT is built on a radically different premise: transformation requires a complete restructuring of identity — not just habit.
            </motion.p>
            <motion.p className="phil-body" custom={0.4} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              We do not sell memberships. We sell inevitability — the absolute certainty that if you follow the system, you will become someone you have never been before.
            </motion.p>
            <motion.div className="phil-statement" custom={0.5} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
              "We do not train athletes. We build versions of humans that have never existed before."
            </motion.div>
          </div>

          <motion.div className="phil-pillars" custom={0.2} variants={fadeUp} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            {PILLARS.map(p => (
              <div className="pillar" key={p.n}>
                <span className="pillar-n">{p.n}</span>
                <span className="pillar-name">{p.name}</span>
                <span className="pillar-sub">{p.sub}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
