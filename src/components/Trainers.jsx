import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const TRAINERS = [
  {
    name: 'MARCUS COLE',
    spec: 'Head Strength Coach',
    exp: '12 Years',
    certs: ['CSCS', 'NSCA', 'FMS'],
    quote: '"Strength is the foundation. Everything else is built on top."',
    img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=600&h=750&q=85',
  },
  {
    name: 'ZARA OKAFOR',
    spec: 'Performance & Mobility',
    exp: '9 Years',
    certs: ['NASM-CPT', 'PRI', 'FRC'],
    quote: '"Mobility is not flexibility. It is earned control."',
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&h=750&q=85',
  },
  {
    name: 'DEX MORGAN',
    spec: 'Metabolic Conditioning',
    exp: '11 Years',
    certs: ['ACSM', 'CrossFit L3', 'PN1'],
    quote: '"Comfort zones are just excuses wearing athletic wear."',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&h=750&q=85',
  },
  {
    name: 'NOVA REYES',
    spec: 'Combat & Power',
    exp: '8 Years',
    certs: ['NSCA', 'USA Boxing', 'CPSS'],
    quote: '"Power without control is nothing. Master both."',
    img: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=600&h=750&q=85',
  },
]

export default function Trainers() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section className="section-wrap" id="trainers" ref={ref} style={{ background: 'var(--deep)' }}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', left: '-10px' }}>03</div>
        <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
          The Coaches
        </motion.div>
        <motion.div
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 16, marginBottom: 4, flexWrap: 'wrap', gap: 16 }}
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
        >
          <div style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase' }}>
            ELITE COACHES.<br /><span style={{ color: 'var(--blue)' }}>ELITE RESULTS</span>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', maxWidth: 320, lineHeight: 1.7 }}>
            Every IRON ASCENT coach is a proven specialist with a decade+ of elite-level training experience. Hover to learn more.
          </p>
        </motion.div>

        <motion.div
          className="trainers-grid"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.25 }}
        >
          {TRAINERS.map((t, i) => (
            <div className="trainer-card" key={i}>
              <img src={t.img} alt={t.name} className="trainer-img" loading="lazy" />
              <div className="trainer-overlay" />
              <div className="trainer-info">
                <div className="trainer-spec">{t.spec}</div>
                <div className="trainer-name">{t.name}</div>
                <div className="trainer-detail">
                  <div style={{ marginBottom: 8, fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>
                    <span style={{ color: 'var(--blue)' }}>{t.exp}</span> Experience
                  </div>
                  <p style={{ fontSize: '0.78rem', fontStyle: 'italic', color: 'rgba(255,255,255,0.55)', marginBottom: 12, lineHeight: 1.5 }}>{t.quote}</p>
                  <div className="trainer-badges">
                    {t.certs.map(c => <span key={c} className="badge">{c}</span>)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
