import { useRef, useState, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const PHASES = [
  {
    id: 0, label: 'Day One', week: 'Start', pct: 8,
    bf: '28%', lbm: '72 kg', str: 100, vo2: 32,
    color: '#666680', glowR: 0, sc: 0.84, bright: 0.45,
    bg: 'linear-gradient(160deg, #080810, #0E0E1C)',
    afterLabel: 'STARTING POINT',
  },
  {
    id: 1, label: 'Foundation', week: 'Wk 1–4', pct: 28,
    bf: '24%', lbm: '76 kg', str: 122, vo2: 36,
    color: '#00E5FF', glowR: 0.3, sc: 0.91, bright: 0.85,
    bg: 'linear-gradient(160deg, #010A18, #001530, #001A38)',
    afterLabel: 'FOUNDATION BUILT',
  },
  {
    id: 2, label: 'Power Ignition', week: 'Wk 5–12', pct: 52,
    bf: '19%', lbm: '82 kg', str: 158, vo2: 41,
    color: '#8B5CF6', glowR: 0.62, sc: 0.97, bright: 1.05,
    bg: 'linear-gradient(160deg, #06041A, #0C0030, #100020)',
    afterLabel: 'POWER IGNITED',
  },
  {
    id: 3, label: 'Metabolic Inferno', week: 'Wk 13–18', pct: 75,
    bf: '14%', lbm: '86 kg', str: 185, vo2: 48,
    color: '#FF2D55', glowR: 0.8, sc: 1.03, bright: 1.18,
    bg: 'linear-gradient(160deg, #160408, #200010, #1C0008)',
    afterLabel: 'RECOMPOSED',
  },
  {
    id: 4, label: 'Peak Ascension', week: 'Wk 19+', pct: 97,
    bf: '9%', lbm: '92 kg', str: 220, vo2: 58,
    color: '#C8A96E', glowR: 1, sc: 1.1, bright: 1.38,
    bg: 'linear-gradient(160deg, #010D12, #002030, rgba(0,229,255,0.07))',
    afterLabel: 'PEAK FORM',
  },
]

const BEFORE = { bf: '28%', lbm: '72 kg', str: 100, vo2: 32 }

/* ── SVG FIGURES ────────────────────────────────────────── */
function BeforeBody() {
  return (
    <svg viewBox="0 0 200 470" style={{ width: '100%', height: '100%', maxWidth: 180 }}>
      {/* Head - slightly drooped */}
      <ellipse cx="100" cy="54" rx="30" ry="33" fill="rgba(70,70,95,0.75)" />
      {/* Neck */}
      <rect x="90" y="83" width="20" height="16" rx="4" fill="rgba(65,65,88,0.7)" />
      {/* Torso - soft, less defined */}
      <path d="M60 98 Q44 112 42 152 Q44 194 54 222 Q72 254 100 252 Q128 254 146 222 Q156 194 158 152 Q156 112 140 98 Z" fill="rgba(58,58,80,0.72)" />
      {/* Shoulder — no caps, just rounded transition */}
      <ellipse cx="44" cy="108" rx="14" ry="12" fill="rgba(62,62,84,0.68)" />
      <ellipse cx="156" cy="108" rx="14" ry="12" fill="rgba(62,62,84,0.68)" />
      {/* Upper arms — slim */}
      <path d="M44 104 Q26 136 28 174" stroke="rgba(60,60,82,0.65)" strokeWidth="22" strokeLinecap="round" fill="none" />
      <path d="M156 104 Q174 136 172 174" stroke="rgba(60,60,82,0.65)" strokeWidth="22" strokeLinecap="round" fill="none" />
      {/* Forearms */}
      <path d="M28 174 Q22 210 26 232" stroke="rgba(58,58,80,0.6)" strokeWidth="16" strokeLinecap="round" fill="none" />
      <path d="M172 174 Q178 210 174 232" stroke="rgba(58,58,80,0.6)" strokeWidth="16" strokeLinecap="round" fill="none" />
      {/* Midsection — wider waist, no abs */}
      <path d="M66 252 Q60 278 62 310 L138 310 Q140 278 134 252 Z" fill="rgba(56,56,78,0.68)" />
      {/* Legs — slim, equal width top-bottom */}
      <path d="M62 310 Q56 370 58 428" stroke="rgba(58,58,80,0.65)" strokeWidth="30" strokeLinecap="round" fill="none" />
      <path d="M138 310 Q144 370 142 428" stroke="rgba(58,58,80,0.65)" strokeWidth="30" strokeLinecap="round" fill="none" />
      {/* Calves */}
      <path d="M58 428 Q54 452 56 464" stroke="rgba(56,56,78,0.6)" strokeWidth="22" strokeLinecap="round" fill="none" />
      <path d="M142 428 Q146 452 144 464" stroke="rgba(56,56,78,0.6)" strokeWidth="22" strokeLinecap="round" fill="none" />
    </svg>
  )
}

function AfterBody({ phaseIdx }) {
  const ph = PHASES[phaseIdx]
  const c = ph.color
  const g = ph.glowR
  const dropAmt = Math.round(24 * g)
  const opBase = 0.38 + 0.32 * g

  return (
    <motion.svg
      viewBox="0 0 200 470"
      style={{
        width: '100%', height: '100%', maxWidth: 180,
        filter: `brightness(${ph.bright}) drop-shadow(0 0 ${dropAmt}px ${c})`,
        transition: 'filter 0.9s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      <defs>
        <linearGradient id={`ag${phaseIdx}`} x1="0%" y1="0%" x2="60%" y2="100%">
          <stop offset="0%" stopColor={c} stopOpacity={opBase + 0.15} />
          <stop offset="60%" stopColor={c} stopOpacity={opBase} />
          <stop offset="100%" stopColor={c} stopOpacity={opBase + 0.25} />
        </linearGradient>
      </defs>
      {/* Head */}
      <ellipse cx="100" cy="46" rx="27" ry="31" fill={`url(#ag${phaseIdx})`} />
      {/* Neck — defined traps */}
      <rect x="87" y="73" width="26" height="18" rx="5" fill={c} opacity={opBase} />
      {/* Traps bulge */}
      <ellipse cx="76" cy="84" rx="12" ry="8" fill={c} opacity={opBase * 0.7} />
      <ellipse cx="124" cy="84" rx="12" ry="8" fill={c} opacity={opBase * 0.7} />
      {/* Chest — wide, V-taper */}
      <path d="M36 90 Q40 76 56 72 L100 80 L144 72 Q160 76 164 90 Q172 128 164 165 Q154 198 142 208 Q122 224 100 222 Q78 224 58 208 Q46 198 36 165 Q28 128 36 90Z" fill={`url(#ag${phaseIdx})`} />
      {/* Pec definition */}
      <path d="M56 112 Q100 132 144 112" stroke={c} strokeWidth="1.2" opacity={0.35 * g} fill="none" />
      {/* Chest line */}
      <line x1="100" y1="88" x2="100" y2="165" stroke={c} strokeWidth="1" opacity={0.22 * g} />
      {/* Shoulder caps — large deltoids */}
      <ellipse cx="34" cy="98" rx="21" ry="17" fill={c} opacity={opBase + 0.05} />
      <ellipse cx="166" cy="98" rx="21" ry="17" fill={c} opacity={opBase + 0.05} />
      {/* Delt striations */}
      <path d="M22 92 Q18 105 20 115" stroke={c} strokeWidth="1.5" opacity={0.28 * g} fill="none" strokeLinecap="round" />
      <path d="M178 92 Q182 105 180 115" stroke={c} strokeWidth="1.5" opacity={0.28 * g} fill="none" strokeLinecap="round" />
      {/* Upper arms — bicep peak visible */}
      <path d="M34 92 Q8 130 12 178" stroke={`url(#ag${phaseIdx})`} strokeWidth={30 + 4 * g} strokeLinecap="round" fill="none" />
      <path d="M166 92 Q192 130 188 178" stroke={`url(#ag${phaseIdx})`} strokeWidth={30 + 4 * g} strokeLinecap="round" fill="none" />
      {/* Bicep peak highlights */}
      <path d="M10 134 Q6 150 10 164" stroke={c} strokeWidth="2" opacity={0.32 * g} fill="none" strokeLinecap="round" />
      <path d="M190 134 Q194 150 190 164" stroke={c} strokeWidth="2" opacity={0.32 * g} fill="none" strokeLinecap="round" />
      {/* Forearms */}
      <path d="M12 178 Q6 218 10 246" stroke={`url(#ag${phaseIdx})`} strokeWidth={22 + 2 * g} strokeLinecap="round" fill="none" />
      <path d="M188 178 Q194 218 190 246" stroke={`url(#ag${phaseIdx})`} strokeWidth={22 + 2 * g} strokeLinecap="round" fill="none" />
      {/* Abs — 6 pack, more visible at higher phases */}
      {[0, 1, 2].map(row => (
        <rect key={row} x="82" y={168 + row * 17} width="36" height="11" rx="5"
          fill={c} opacity={(0.22 + 0.18 * g) * (1 - row * 0.07)} />
      ))}
      <line x1="100" y1="166" x2="100" y2="218" stroke={c} strokeWidth="1" opacity={0.28 * g} />
      {/* Obliques */}
      <path d="M60 175 Q56 195 58 215" stroke={c} strokeWidth="1.5" opacity={0.22 * g} fill="none" strokeLinecap="round" />
      <path d="M140 175 Q144 195 142 215" stroke={c} strokeWidth="1.5" opacity={0.22 * g} fill="none" strokeLinecap="round" />
      {/* Serratus */}
      <path d="M50 148 Q46 158 50 168" stroke={c} strokeWidth="1.5" opacity={0.18 * g} fill="none" />
      <path d="M150 148 Q154 158 150 168" stroke={c} strokeWidth="1.5" opacity={0.18 * g} fill="none" />
      {/* Narrow waist → flared hips */}
      <path d="M60 222 Q52 248 54 272 L146 272 Q148 248 140 222 Z" fill={`url(#ag${phaseIdx})`} />
      {/* Quads — thick, flared */}
      <path d="M54 272 Q36 340 40 396" stroke={`url(#ag${phaseIdx})`} strokeWidth={38 + 6 * g} strokeLinecap="round" fill="none" />
      <path d="M146 272 Q164 340 160 396" stroke={`url(#ag${phaseIdx})`} strokeWidth={38 + 6 * g} strokeLinecap="round" fill="none" />
      {/* Quad separation */}
      <path d="M38 300 Q42 330 40 358" stroke={c} strokeWidth="1.5" opacity={0.22 * g} fill="none" />
      <path d="M162 300 Q158 330 160 358" stroke={c} strokeWidth="1.5" opacity={0.22 * g} fill="none" />
      {/* Calves — diamond shape */}
      <path d="M40 396 Q34 428 38 454" stroke={`url(#ag${phaseIdx})`} strokeWidth={26 + 2 * g} strokeLinecap="round" fill="none" />
      <path d="M160 396 Q166 428 162 454" stroke={`url(#ag${phaseIdx})`} strokeWidth={26 + 2 * g} strokeLinecap="round" fill="none" />
      {/* Ground glow — only on higher phases */}
      {g > 0.4 && (
        <ellipse cx="100" cy="466" rx={70 * g} ry="6" fill={c} opacity={0.18 * g} style={{ filter: 'blur(6px)' }} />
      )}
    </motion.svg>
  )
}

/* ── STAT ROW ────────────────────────────────────────────── */
function StatRow({ label, before, after, color, isPositive }) {
  const changed = before !== after
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '7px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <span style={{ fontFamily: 'var(--f-label)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', width: 72, flexShrink: 0 }}>{label}</span>
      <span style={{ fontFamily: 'var(--f-ui)', fontSize: '0.82rem', color: 'rgba(255,255,255,0.35)', width: 52 }}>{before}</span>
      <svg width="20" height="12" viewBox="0 0 20 12" style={{ flexShrink: 0 }}>
        <path d="M0 6 L16 6 M12 2 L18 6 L12 10" stroke={changed ? color : 'rgba(255,255,255,0.15)'} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <motion.span
        key={after}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ fontFamily: 'var(--f-ui)', fontSize: '0.88rem', fontWeight: 700, color: changed ? color : 'var(--muted)' }}
      >
        {after}
      </motion.span>
    </div>
  )
}

/* ── MAIN COMPONENT ─────────────────────────────────────── */
export default function Simulator() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.12 })
  const [activePhase, setActivePhase] = useState(0)
  const [pct, setPct] = useState(8)
  const [dragging, setDragging] = useState(false)
  const simRef = useRef(null)

  const ph = PHASES[activePhase]

  const calcPct = useCallback(clientX => {
    const r = simRef.current?.getBoundingClientRect()
    if (!r) return
    let p = ((clientX - r.left) / r.width) * 100
    p = Math.max(4, Math.min(97, p))
    setPct(p)
    const nearest = PHASES.reduce((best, ph, i) =>
      Math.abs(p - ph.pct) < Math.abs(p - PHASES[best].pct) ? i : best, 0)
    setActivePhase(nearest)
  }, [])

  const onMouseDown = e => { setDragging(true); e.preventDefault() }
  const onMouseMove = e => { if (dragging) calcPct(e.clientX) }
  const onMouseUp = () => setDragging(false)
  const onTouchMove = e => { if (dragging && e.touches[0]) calcPct(e.touches[0].clientX) }

  const selectPhase = i => {
    setActivePhase(i)
    const target = PHASES[i].pct
    let current = pct
    const step = () => {
      current += (target - current) * 0.18
      setPct(Math.abs(target - current) < 0.4 ? target : current)
      if (Math.abs(target - current) > 0.4) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  return (
    <section className="section-wrap" id="transformation" ref={ref}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', right: '-10px' }}>06</div>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 20, marginBottom: 56 }}>
          <div>
            <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
              Transformation Simulator
            </motion.div>
            <motion.div
              style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16 }}
              initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
            >
              SEE THE<br /><span style={{ color: 'var(--red)' }}>DIFFERENCE</span>
            </motion.div>
          </div>
          <motion.p
            style={{ color: 'var(--muted)', fontSize: '0.92rem', maxWidth: 340, lineHeight: 1.75 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.25 }}
          >
            Select a phase below or drag the divider to reveal what becomes possible. Every number is real — drawn from member averages per phase.
          </motion.p>
        </div>

        <motion.div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 40, alignItems: 'start' }}
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.3 }}
        >
          {/* LEFT — phases + stats */}
          <div>
            {/* Phase pills */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 32 }}>
              {PHASES.map((p, i) => (
                <button
                  key={i}
                  onClick={() => selectPhase(i)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14, padding: '13px 18px',
                    background: activePhase === i ? 'rgba(0,0,0,0.5)' : 'var(--card)',
                    border: `1px solid ${activePhase === i ? p.color : 'rgba(255,255,255,0.06)'}`,
                    boxShadow: activePhase === i ? `0 0 20px ${p.color}22` : 'none',
                    transition: 'all 0.35s cubic-bezier(0.16,1,0.3,1)',
                    cursor: 'pointer', textAlign: 'left',
                  }}
                >
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: activePhase === i ? p.color : 'var(--dim)', boxShadow: activePhase === i ? `0 0 8px ${p.color}` : 'none', flexShrink: 0, transition: 'all 0.3s' }} />
                  <span style={{ fontFamily: 'var(--f-label)', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: activePhase === i ? 'var(--white)' : 'var(--muted)', flex: 1, transition: 'color 0.3s' }}>{p.label}</span>
                  <span style={{ fontFamily: 'var(--f-ui)', fontSize: '0.6rem', color: activePhase === i ? p.color : 'var(--dim)', transition: 'color 0.3s' }}>{p.week}</span>
                </button>
              ))}
            </div>

            {/* Stats comparison */}
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', padding: '20px 20px 12px' }}>
              <div style={{ fontFamily: 'var(--f-ui)', fontSize: '0.6rem', letterSpacing: '0.3em', color: ph.color, textTransform: 'uppercase', marginBottom: 14, transition: 'color 0.4s' }}>
                PHASE COMPARISON
              </div>
              <StatRow label="Body Fat" before={BEFORE.bf} after={ph.bf} color={ph.color} />
              <StatRow label="Lean Mass" before={BEFORE.lbm} after={ph.lbm} color={ph.color} />
              <StatRow label="Strength" before="1.0×" after={`${(ph.str / 100).toFixed(2)}×`} color={ph.color} />
              <StatRow label="VO₂ Max" before={`${BEFORE.vo2}`} after={`${ph.vo2}`} color={ph.color} />
              {activePhase > 0 && (
                <motion.div
                  key={activePhase}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ marginTop: 14, padding: '10px 14px', background: `${ph.color}14`, border: `1px solid ${ph.color}33`, fontFamily: 'var(--f-label)', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: ph.color }}
                >
                  {ph.afterLabel}
                </motion.div>
              )}
            </div>
          </div>

          {/* RIGHT — the simulator */}
          <div>
            <div
              ref={simRef}
              style={{ position: 'relative', height: 520, overflow: 'hidden', border: '1px solid var(--border)', userSelect: 'none', cursor: dragging ? 'ew-resize' : 'default' }}
              onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}
              onTouchMove={onTouchMove} onTouchEnd={onMouseUp}
            >
              {/* BEFORE panel */}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, #080810, #0E0E1C)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 0 }}>
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', filter: 'blur(0.8px) brightness(0.42) grayscale(0.5)' }}>
                  <BeforeBody />
                </div>
                {/* Before label */}
                <div style={{ position: 'absolute', bottom: 18, left: 16, fontFamily: 'var(--f-ui)', fontSize: '0.58rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', borderLeft: '2px solid rgba(255,255,255,0.25)', paddingLeft: 10 }}>
                  BEFORE
                </div>
              </div>

              {/* AFTER panel — clipped */}
              <motion.div
                style={{
                  position: 'absolute', inset: 0,
                  clipPath: `inset(0 ${100 - pct}% 0 0)`,
                  transition: dragging ? 'none' : 'clip-path 0.05s',
                }}
              >
                {/* Phase-colored background */}
                <div style={{ position: 'absolute', inset: 0, background: ph.bg, transition: 'background 0.9s cubic-bezier(0.16,1,0.3,1)' }} />

                {/* Phase glow */}
                {ph.glowR > 0 && (
                  <div style={{
                    position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
                    width: '100%', height: '65%',
                    background: `radial-gradient(ellipse at 50% 100%, ${ph.color}${Math.round(ph.glowR * 35).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: 'blur(20px)',
                    transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1)',
                  }} />
                )}

                {/* After body */}
                <div style={{
                  position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
                  transform: `scale(${ph.sc})`, transformOrigin: 'bottom center',
                  transition: 'transform 0.9s cubic-bezier(0.16,1,0.3,1)',
                }}>
                  <AfterBody phaseIdx={activePhase} />
                </div>

                {/* After label */}
                <div style={{
                  position: 'absolute', bottom: 18, left: '55%',
                  fontFamily: 'var(--f-ui)', fontSize: '0.58rem', letterSpacing: '0.3em', textTransform: 'uppercase',
                  color: ph.color, borderLeft: `2px solid ${ph.color}`, paddingLeft: 10,
                  transition: 'color 0.5s, border-color 0.5s',
                  textShadow: ph.glowR > 0.5 ? `0 0 12px ${ph.color}` : 'none',
                }}>
                  <AnimatePresence mode="wait">
                    <motion.span key={activePhase} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                      {ph.afterLabel}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Stat badges — only at higher phases */}
                {activePhase >= 2 && (
                  <motion.div
                    key={activePhase}
                    initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                    style={{ position: 'absolute', top: 20, left: '55%', display: 'flex', flexDirection: 'column', gap: 6 }}
                  >
                    <div style={{ fontFamily: 'var(--f-ui)', fontSize: '0.65rem', color: ph.color, background: 'rgba(0,0,0,0.6)', padding: '4px 10px', border: `1px solid ${ph.color}44`, letterSpacing: '0.1em' }}>
                      BF {ph.bf}
                    </div>
                    <div style={{ fontFamily: 'var(--f-ui)', fontSize: '0.65rem', color: ph.color, background: 'rgba(0,0,0,0.6)', padding: '4px 10px', border: `1px solid ${ph.color}44`, letterSpacing: '0.1em' }}>
                      STR {(ph.str / 100).toFixed(2)}×
                    </div>
                  </motion.div>
                )}
              </motion.div>

              {/* Divider handle */}
              <div
                style={{
                  position: 'absolute', top: 0, bottom: 0, left: `${pct}%`,
                  width: 2, background: 'rgba(255,255,255,0.8)',
                  cursor: 'ew-resize', zIndex: 10,
                  boxShadow: '0 0 12px rgba(255,255,255,0.3)',
                  transition: dragging ? 'none' : 'left 0.05s',
                }}
                onMouseDown={onMouseDown}
                onTouchStart={e => { setDragging(true); e.preventDefault() }}
              >
                {/* Handle circle */}
                <div style={{
                  position: 'absolute', top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'var(--white)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 0 20px rgba(0,0,0,0.5)',
                }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--void)', fontWeight: 900, userSelect: 'none', letterSpacing: '-0.05em' }}>⟺</span>
                </div>
              </div>
            </div>

            {/* Phase progress bar */}
            <div style={{ marginTop: 10, height: 2, background: 'var(--border)', position: 'relative', overflow: 'hidden' }}>
              <motion.div
                style={{ position: 'absolute', top: 0, left: 0, height: '100%', background: ph.color, transition: 'background 0.5s, width 0.5s cubic-bezier(0.16,1,0.3,1)', width: `${pct}%` }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <span style={{ fontFamily: 'var(--f-label)', fontSize: '0.58rem', letterSpacing: '0.2em', color: 'var(--dim)', textTransform: 'uppercase' }}>Day 1</span>
              <span style={{ fontFamily: 'var(--f-label)', fontSize: '0.58rem', letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase' }}>Peak Ascension</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
