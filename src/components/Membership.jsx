import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const TIERS = [
  {
    tier: 'Tier I', name: 'INITIATE', tagline: 'The journey begins here.',
    monthly: 149, color: '#888899', glow: 'rgba(136,136,153,0.1)',
    features: [
      { text: 'Unlimited facility access', on: true },
      { text: 'Foundation Protocol', on: true },
      { text: 'Basic biometric tracking', on: true },
      { text: 'Group conditioning classes', on: true },
      { text: 'Personal protocol design', on: false },
      { text: '1-on-1 coaching sessions', on: false },
      { text: 'AI performance prediction', on: false },
      { text: 'Apex nutrition protocol', on: false },
    ],
    cta: 'Start Here',
  },
  {
    tier: 'Tier II', name: 'ELITE', tagline: 'Where transformation accelerates.',
    monthly: 299, color: '#00E5FF', glow: 'rgba(0,229,255,0.1)',
    featured: true,
    badge: 'Most Popular',
    features: [
      { text: 'Unlimited facility access', on: true },
      { text: 'All four protocols', on: true },
      { text: 'Full biometric suite', on: true },
      { text: 'Group + private classes', on: true },
      { text: 'Personal protocol design', on: true },
      { text: '4 coaching sessions/month', on: true },
      { text: 'AI performance prediction', on: true },
      { text: 'Apex nutrition protocol', on: false },
    ],
    cta: 'Ascend Now',
  },
  {
    tier: 'Tier III', name: 'APEX', tagline: 'For those who refuse limits.',
    monthly: 599, color: '#C8A96E', glow: 'rgba(200,169,110,0.1)',
    features: [
      { text: 'Unlimited facility access', on: true },
      { text: 'All four protocols', on: true },
      { text: 'Full biometric suite', on: true },
      { text: 'Unlimited private classes', on: true },
      { text: 'Personal protocol design', on: true },
      { text: 'Daily coaching access', on: true },
      { text: 'AI performance prediction', on: true },
      { text: 'Apex nutrition protocol', on: true },
    ],
    cta: 'Claim Apex',
  },
]

export default function Membership() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [annual, setAnnual] = useState(false)
  const [glowPos, setGlowPos] = useState({})

  const price = (m) => annual ? Math.round(m * 0.8) : m

  const onMouseMove = (e, i) => {
    const r = e.currentTarget.getBoundingClientRect()
    setGlowPos(prev => ({ ...prev, [i]: { x: e.clientX - r.left, y: e.clientY - r.top } }))
  }

  return (
    <section className="section-wrap" id="membership" ref={ref} style={{ background: 'var(--deep)' }}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', left: '-10px' }}>09</div>
        <div style={{ textAlign: 'center' }}>
          <motion.div className="label" style={{ justifyContent: 'center' }} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
            Ascension Levels
          </motion.div>
          <motion.div
            style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16, marginBottom: 16 }}
            initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
          >
            CHOOSE YOUR<br /><span style={{ color: 'var(--blue)' }}>TIER</span>
          </motion.div>
          <motion.p
            style={{ color: 'var(--muted)', fontSize: '0.95rem', maxWidth: 460, margin: '0 auto 36px', lineHeight: 1.75 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
          >
            Every ascension begins at a level. There is no wrong entry point — only the wrong choice to remain where you are.
          </motion.p>

          <motion.div className="mem-toggle" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.25 }}>
            <span className={`mem-toggle-lbl ${!annual ? 'active' : ''}`}>Monthly</span>
            <div className={`mem-toggle-track ${annual ? 'on' : ''}`} onClick={() => setAnnual(a => !a)}>
              <div className="mem-toggle-thumb" />
            </div>
            <span className={`mem-toggle-lbl ${annual ? 'active' : ''}`}>Annual</span>
            {annual && <span className="save-badge">Save 20%</span>}
          </motion.div>
        </div>

        <motion.div className="mem-grid" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.3 }}>
          {TIERS.map((t, i) => (
            <div
              key={i}
              className={`mcard ${t.featured ? 'featured' : ''}`}
              style={{ '--mc': t.color, '--mg': t.glow }}
              onMouseMove={e => onMouseMove(e, i)}
            >
              {glowPos[i] && (
                <div className="mcard-glow" style={{ left: glowPos[i].x, top: glowPos[i].y, transform: 'translate(-50%,-50%)' }} />
              )}
              {t.badge && <div className="mcard-badge">{t.badge}</div>}
              <div className="m-tier" style={{ color: t.color }}>{t.tier}</div>
              <div className="m-name">{t.name}</div>
              <div className="m-tagline">{t.tagline}</div>
              <div className="m-price">
                <motion.span
                  className="m-num"
                  key={`${annual}-${t.monthly}`}
                  style={{ color: t.color }}
                  initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                >
                  ${price(t.monthly)}
                </motion.span>
                <span className="m-per">/month{annual && <span style={{ color: 'var(--gold)', marginLeft: 6, fontSize: '0.7rem' }}>billed annually</span>}</span>
              </div>
              <div className="m-div" />
              <ul className="m-feats" style={{ '--mc': t.color }}>
                {t.features.map((f, fi) => (
                  <li key={fi} className={f.on ? 'on' : ''}>{f.text}</li>
                ))}
              </ul>
              <a href="#contact" className="m-cta" onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                {t.cta}
              </a>
            </div>
          ))}
        </motion.div>

        <motion.p
          style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.82rem', marginTop: 28 }}
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.5 }}
        >
          All memberships include a 7-day free trial. No contracts. Cancel anytime. Results guaranteed or full refund.
        </motion.p>
      </div>
    </section>
  )
}
