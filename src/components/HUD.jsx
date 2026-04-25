import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const RINGS = [
  { val: 92, color: '#00E5FF', label: 'Strength' },
  { val: 87, color: '#8B5CF6', label: 'Endurance' },
  { val: 95, color: '#FF2D55', label: 'Power' },
  { val: 78, color: '#C8A96E', label: 'Focus' },
]
const BARS = [
  { label: 'Recovery', val: 96, color: '#00D084' },
  { label: 'Nutrition', val: 88, color: '#00E5FF' },
  { label: 'Sleep Quality', val: 91, color: '#8B5CF6' },
]
const C = 2 * Math.PI * 38

function AnimCounter({ target, active }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) return
    let s = null
    const dur = 2200
    const step = ts => {
      if (!s) s = ts
      const p = Math.min((ts - s) / dur, 1)
      const e = 1 - Math.pow(1 - p, 3)
      setN(Math.round(e * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [active, target])
  return <>{n}</>
}

export default function HUD() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <section className="section-wrap" id="performance" ref={ref}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', right: '-10px' }}>04</div>
        <div className="hud-grid">
          <div>
            <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
              Performance HUD
            </motion.div>
            <motion.div
              style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16, marginBottom: 20 }}
              initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
            >
              MEASURE WHAT<br /><span style={{ color: 'var(--blue)' }}>MATTERS</span>
            </motion.div>
            <motion.p className="hud-desc" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.25 }}>
              Every elite athlete needs data. Our proprietary tracking system monitors five core performance vectors in real time — giving you the clarity to push harder and recover smarter than ever.
            </motion.p>
            <motion.div className="hud-feats" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.35 }}>
              {[
                { color: 'var(--blue)', name: 'Real-Time Biometric Sync', sub: 'HRV, oxygen saturation, lactate threshold' },
                { color: 'var(--purple)', name: 'AI Performance Prediction', sub: 'Machine learning peak performance windows' },
                { color: 'var(--red)', name: 'Neural Load Monitoring', sub: 'Prevents overtraining before it derails progress' },
              ].map(f => (
                <div className="hud-feat" key={f.name}>
                  <div className="feat-icon" style={{ background: f.color }} />
                  <div>
                    <div className="feat-name">{f.name}</div>
                    <div className="feat-sub">{f.sub}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div className="hud-dash" initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}>
            <div className="hud-corner tl" /><div className="hud-corner tr" />
            <div className="hud-corner bl" /><div className="hud-corner br" />
            <div className="hud-header">
              <span className="hud-title">ATHLETE PERFORMANCE MATRIX</span>
              <span className="hud-live"><span className="live-dot" />LIVE</span>
            </div>
            <div className="hud-rings">
              {RINGS.map(r => (
                <div className="ring-cell" key={r.label}>
                  <div className="ring-wrap">
                    <svg className="ring-svg" viewBox="0 0 96 96">
                      <circle className="ring-bg" cx="48" cy="48" r="38" />
                      <circle
                        className="ring-fill"
                        cx="48" cy="48" r="38"
                        stroke={r.color}
                        style={{ strokeDashoffset: inView ? C - (r.val / 100) * C : C }}
                      />
                    </svg>
                    <div className="ring-val" style={{ color: r.color }}>
                      <AnimCounter target={r.val} active={inView} />%
                    </div>
                  </div>
                  <div className="ring-lbl">{r.label}</div>
                </div>
              ))}
            </div>
            <div className="hud-bars">
              {BARS.map(b => (
                <div className="hbar" key={b.label}>
                  <div className="hbar-lbl">{b.label} <span>{b.val}%</span></div>
                  <div className="hbar-track">
                    <div className="hbar-fill" style={{ background: b.color, width: inView ? `${b.val}%` : '0%' }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
