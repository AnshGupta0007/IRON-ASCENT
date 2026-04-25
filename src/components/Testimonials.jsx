import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const TESTI = [
  {
    quote: "I've trained at five different gyms over twelve years. IRON ASCENT is not comparable. The protocols are surgical. I dropped 22kg and hit my first 200kg deadlift in 18 weeks. I am a completely different person.",
    name: 'JAMES OKONKWO',
    result: 'Lost 22kg · First 200kg Deadlift',
    weeks: '18 weeks',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    stars: 5,
  },
  {
    quote: "The mental fortitude training changed my entire life — not just my body. I came in as a burned-out executive. I left as an athlete. The Performance HUD showed me data about myself I never knew existed.",
    name: 'SARAH CHEN',
    result: '+18kg Lean Muscle · PR in every lift',
    weeks: '24 weeks',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    stars: 5,
  },
  {
    quote: "I was skeptical of the price. Three months in, I realized I was underpaying. The combination of Marcus's strength protocols and Zara's mobility work completely rebuilt my body. My back pain of 6 years? Gone.",
    name: 'DANIEL VOSS',
    result: 'Eliminated chronic back pain · 15% BF drop',
    weeks: '12 weeks',
    img: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=120&h=120&q=80',
    stars: 5,
  },
  {
    quote: "From marathon runner to powerlifter to IRON ASCENT athlete — this is the only program that has ever addressed every aspect of my performance. The Metabolic Inferno phase broke and rebuilt me completely.",
    name: 'PRIYA SHARMA',
    result: 'Combined athlete · Top 5% VO2 Max',
    weeks: '20 weeks',
    img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=120&h=120&q=80',
    stars: 5,
  },
  {
    quote: "Nova's combat training is unlike anything I've experienced. The way it's integrated with strength and conditioning work creates an athlete, not just a fighter. I'm 38 and in the best shape of my life.",
    name: 'MARCUS BELL',
    result: '+32% power output · Combat certified',
    weeks: '16 weeks',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&h=120&q=80',
    stars: 5,
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive(a => (a + 1) % TESTI.length), 6000)
    return () => clearInterval(id)
  }, [])

  const t = TESTI[active]

  return (
    <section className="section-wrap" id="results" ref={ref}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', left: '-10px' }}>08</div>
        <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
          Real Results
        </motion.div>
        <motion.div
          style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16, marginBottom: 48, maxWidth: 600 }}
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
        >
          PROOF OF<br /><span style={{ color: 'var(--blue)' }}>TRANSFORMATION</span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.25 }}>
          <div className="testi-outer">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="testi-card"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="testi-bigquote">"</div>
                <p className="testi-quote">"{t.quote}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
                  <div className="testi-footer">
                    <img src={t.img} alt={t.name} className="testi-avatar" loading="lazy" />
                    <div>
                      <div className="testi-name">{t.name}</div>
                      <div className="testi-result">{t.result} · {t.weeks}</div>
                    </div>
                  </div>
                  <div className="testi-stars" style={{ marginLeft: 0 }}>
                    {Array.from({ length: t.stars }).map((_, i) => <span key={i} className="star">★</span>)}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="testi-controls">
              <div className="testi-dots">
                {TESTI.map((_, i) => (
                  <button key={i} className={`tdot ${i === active ? 'active' : ''}`} onClick={() => setActive(i)} aria-label={`Testimonial ${i + 1}`} />
                ))}
              </div>
              <div className="testi-arrows">
                <button className="tarrow" onClick={() => setActive(a => (a - 1 + TESTI.length) % TESTI.length)}>←</button>
                <button className="tarrow" onClick={() => setActive(a => (a + 1) % TESTI.length)}>→</button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
