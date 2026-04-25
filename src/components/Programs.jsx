import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const PROGRAMS = [
  {
    n: '01', phase: 'Phase I — Foundation',
    name: 'FOUNDATION\nPROTOCOL',
    color: '#00E5FF', glow: 'rgba(0,229,255,0.08)',
    intensity: 3, maxIntensity: 5,
    desc: 'Neuromuscular activation, joint integrity, and movement pattern mastery. You cannot build a tower on sand. Every elite performance begins here.',
    metrics: [{ val: '4', lbl: 'Weeks' }, { val: '5×', lbl: 'Per Week' }, { val: '72h', lbl: 'Recovery' }],
  },
  {
    n: '02', phase: 'Phase II — Power',
    name: 'POWER\nIGNITION',
    color: '#8B5CF6', glow: 'rgba(139,92,246,0.08)',
    intensity: 4, maxIntensity: 5,
    desc: 'Explosive strength development. Maximum fast-twitch fiber recruitment. This is where your numbers move — fast and permanently.',
    metrics: [{ val: '8', lbl: 'Weeks' }, { val: '6×', lbl: 'Per Week' }, { val: '+34%', lbl: 'Strength' }],
  },
  {
    n: '03', phase: 'Phase III — Inferno',
    name: 'METABOLIC\nINFERNO',
    color: '#FF2D55', glow: 'rgba(255,45,85,0.08)',
    intensity: 5, maxIntensity: 5,
    desc: 'High-intensity metabolic conditioning. Burn. Rebuild. Ascend. Your body composition will be permanently redefined by the end of this phase.',
    metrics: [{ val: '6', lbl: 'Weeks' }, { val: '2×', lbl: 'Daily' }, { val: '−18%', lbl: 'Body Fat' }],
  },
  {
    n: '04', phase: 'Phase IV — Apex',
    name: 'PEAK\nASCENSION',
    color: '#C8A96E', glow: 'rgba(200,169,110,0.08)',
    intensity: 5, maxIntensity: 5,
    desc: 'Competition-level conditioning, mental fortitude protocols, and peak performance maintenance. This phase has no end — it is your new standard of existence.',
    metrics: [{ val: '∞', lbl: 'Duration' }, { val: '7×', lbl: 'Per Week' }, { val: 'Elite', lbl: 'Status' }],
  },
]

export default function Programs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const scrollRef = useRef(null)
  let isDown = useRef(false), startX = useRef(0), scrollLeft = useRef(0)

  const onMouseDown = e => { isDown.current = true; startX.current = e.pageX - scrollRef.current.offsetLeft; scrollLeft.current = scrollRef.current.scrollLeft }
  const onMouseLeave = () => { isDown.current = false }
  const onMouseUp = () => { isDown.current = false }
  const onMouseMove = e => { if (!isDown.current) return; e.preventDefault(); const x = e.pageX - scrollRef.current.offsetLeft; scrollRef.current.scrollLeft = scrollLeft.current - (x - startX.current) * 1.5 }

  return (
    <section className="section-wrap" id="protocol" ref={ref}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', right: '-10px' }}>02</div>
        <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
          The Protocol
        </motion.div>
        <motion.div
          style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16, marginBottom: 8 }}
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
        >
          SYSTEMS BUILT FOR<br /><span style={{ color: 'var(--purple)' }}>DOMINANCE</span>
        </motion.div>
        <motion.p
          style={{ color: 'var(--muted)', fontSize: '0.97rem', lineHeight: 1.75, maxWidth: 500, marginBottom: 8 }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.25 }}
        >
          Four distinct phases. One unified system. Engineered with military precision and cutting-edge sports science.
          <span style={{ color: 'var(--muted)', fontSize: '0.82rem', display: 'block', marginTop: 8 }}>← Drag to explore</span>
        </motion.p>
      </div>

      <motion.div
        className="programs-scroll"
        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.35 }}
        ref={scrollRef}
        onMouseDown={onMouseDown} onMouseLeave={onMouseLeave} onMouseUp={onMouseUp} onMouseMove={onMouseMove}
        style={{ paddingLeft: 'var(--pad)', paddingRight: 'var(--pad)' }}
      >
        <div className="programs-track">
          {PROGRAMS.map(p => (
            <div
              key={p.n}
              className="pcard"
              style={{ '--pc': p.color, '--pg': p.glow }}
            >
              <div className="pcard-big-n">{p.n}</div>
              <div className="pcard-phase">{p.phase}</div>
              <div className="pcard-name">{p.name.split('\n').map((l, i) => <span key={i} style={{ display: 'block' }}>{l}</span>)}</div>
              <div className="pcard-intensity">
                {Array.from({ length: p.maxIntensity }).map((_, i) => (
                  <div key={i} className="pcard-intensity-dot" style={{ background: i < p.intensity ? p.color : 'rgba(255,255,255,0.1)' }} />
                ))}
                <span style={{ fontFamily: 'var(--f-label)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginLeft: 6 }}>Intensity</span>
              </div>
              <div className="pcard-desc">{p.desc}</div>
              <div className="pcard-metrics">
                {p.metrics.map(m => (
                  <div className="pm" key={m.lbl}>
                    <div className="pm-val">{m.val}</div>
                    <div className="pm-lbl">{m.lbl}</div>
                  </div>
                ))}
              </div>
              <button className="pcard-cta">
                Explore Program
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
