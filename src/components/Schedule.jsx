import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const TYPES = {
  all: { label: 'All Classes', color: 'var(--white)' },
  strength: { label: 'Strength', color: '#00E5FF' },
  hiit: { label: 'HIIT', color: '#FF2D55' },
  yoga: { label: 'Yoga & Mobility', color: '#8B5CF6' },
  boxing: { label: 'Combat', color: '#FF6B35' },
  cycling: { label: 'Cycling', color: '#00D084' },
}

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']

const SCHEDULE = {
  '6:00 AM': [
    { name: 'IRON LIFT', type: 'strength', trainer: 'Marcus', dur: '60' },
    null,
    { name: 'IRON LIFT', type: 'strength', trainer: 'Marcus', dur: '60' },
    null,
    { name: 'IRON LIFT', type: 'strength', trainer: 'Dex', dur: '60' },
    { name: 'OPEN GYM', type: 'strength', trainer: 'Staff', dur: '90' },
    null,
  ],
  '7:30 AM': [
    { name: 'BURN HIIT', type: 'hiit', trainer: 'Nova', dur: '45' },
    { name: 'BURN HIIT', type: 'hiit', trainer: 'Nova', dur: '45' },
    null,
    { name: 'BURN HIIT', type: 'hiit', trainer: 'Dex', dur: '45' },
    null,
    { name: 'MEGA HIIT', type: 'hiit', trainer: 'Nova', dur: '60' },
    { name: 'BURN HIIT', type: 'hiit', trainer: 'Dex', dur: '45' },
  ],
  '9:00 AM': [
    { name: 'FLOW YOGA', type: 'yoga', trainer: 'Zara', dur: '60' },
    null,
    { name: 'FLOW YOGA', type: 'yoga', trainer: 'Zara', dur: '60' },
    null,
    { name: 'POWER YOGA', type: 'yoga', trainer: 'Zara', dur: '60' },
    { name: 'FLOW YOGA', type: 'yoga', trainer: 'Zara', dur: '60' },
    { name: 'RECOVERY YOGA', type: 'yoga', trainer: 'Zara', dur: '75' },
  ],
  '12:00 PM': [
    { name: 'POWER CYCLE', type: 'cycling', trainer: 'Dex', dur: '45' },
    { name: 'POWER CYCLE', type: 'cycling', trainer: 'Dex', dur: '45' },
    { name: 'POWER CYCLE', type: 'cycling', trainer: 'Dex', dur: '45' },
    { name: 'POWER CYCLE', type: 'cycling', trainer: 'Dex', dur: '45' },
    { name: 'POWER CYCLE', type: 'cycling', trainer: 'Dex', dur: '45' },
    null,
    null,
  ],
  '5:30 PM': [
    { name: 'IRON LIFT', type: 'strength', trainer: 'Marcus', dur: '60' },
    { name: 'COMBAT BOX', type: 'boxing', trainer: 'Nova', dur: '60' },
    { name: 'IRON LIFT', type: 'strength', trainer: 'Marcus', dur: '60' },
    { name: 'COMBAT BOX', type: 'boxing', trainer: 'Nova', dur: '60' },
    { name: 'IRON LIFT', type: 'strength', trainer: 'Marcus', dur: '60' },
    null,
    null,
  ],
  '7:00 PM': [
    { name: 'COMBAT BOX', type: 'boxing', trainer: 'Nova', dur: '60' },
    { name: 'BURN HIIT', type: 'hiit', trainer: 'Dex', dur: '45' },
    { name: 'COMBAT BOX', type: 'boxing', trainer: 'Nova', dur: '60' },
    { name: 'BURN HIIT', type: 'hiit', trainer: 'Dex', dur: '45' },
    { name: 'FLOW YOGA', type: 'yoga', trainer: 'Zara', dur: '60' },
    null,
    null,
  ],
}

const TIMES = Object.keys(SCHEDULE)

export default function Schedule() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const bgColor = type => {
    const map = { strength: 'rgba(0,229,255,0.1)', hiit: 'rgba(255,45,85,0.1)', yoga: 'rgba(139,92,246,0.1)', boxing: 'rgba(255,107,53,0.1)', cycling: 'rgba(0,208,132,0.1)' }
    return map[type] || 'rgba(255,255,255,0.03)'
  }
  const textColor = type => {
    const map = { strength: '#00E5FF', hiit: '#FF2D55', yoga: '#8B5CF6', boxing: '#FF6B35', cycling: '#00D084' }
    return map[type] || 'var(--white)'
  }

  return (
    <section className="section-wrap" id="schedule" ref={ref} style={{ background: 'var(--deep)' }}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', left: '-10px' }}>05</div>
        <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
          Class Schedule
        </motion.div>
        <motion.div
          style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16, marginBottom: 28 }}
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
        >
          THIS WEEK'S<br /><span style={{ color: 'var(--blue)' }}>BATTLEGROUND</span>
        </motion.div>

        <motion.div className="schedule-filters" initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.25 }}>
          {Object.entries(TYPES).map(([key, { label, color }]) => (
            <button key={key} className={`sfilter ${filter === key ? 'active' : ''}`}
              style={filter === key ? { '--blue': color, borderColor: color, color } : {}}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </motion.div>

        <motion.div
          style={{ overflowX: 'auto' }}
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="schedule-grid" style={{ minWidth: 700 }}>
            <div className="sch-head" />
            {DAYS.map(d => <div className="sch-head" key={d}>{d}</div>)}
            {TIMES.map(time => (
              <>
                <div className="sch-time" key={`t-${time}`}>{time}</div>
                {SCHEDULE[time].map((cls, di) => {
                  if (!cls) return <div className="sch-cell empty" key={`${time}-${di}`} />
                  const active = filter === 'all' || filter === cls.type
                  return (
                    <div
                      key={`${time}-${di}`}
                      className={`sch-cell ${!active ? 'dimmed' : ''}`}
                      style={{ background: bgColor(cls.type), borderColor: active && selected === `${time}-${di}` ? textColor(cls.type) : 'transparent' }}
                      onClick={() => setSelected(selected === `${time}-${di}` ? null : `${time}-${di}`)}
                    >
                      <div className="sch-cname" style={{ color: textColor(cls.type) }}>{cls.name}</div>
                      <div className="sch-cmeta">{cls.dur}min</div>
                      <div className="sch-trainer">{cls.trainer}</div>
                    </div>
                  )
                })}
              </>
            ))}
          </div>
        </motion.div>

        <AnimatePresence>
          {selected && (() => {
            const [time, dayIdx] = selected.split('-').reduce((a, c, i) => i === 0 ? [a[0] + '-' + c, a[1]] : [a[0].slice(1), c], ['', ''])
            // rebuild time from selected key
            const selTime = selected.substring(0, selected.lastIndexOf('-'))
            const selDay = parseInt(selected.split('-').pop())
            const cls = SCHEDULE[selTime]?.[selDay]
            if (!cls) return null
            return (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                style={{ background: 'var(--card)', border: `1px solid ${textColor(cls.type)}`, padding: '20px 24px', marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--f-label)', fontSize: '1rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: textColor(cls.type) }}>{cls.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--muted)', marginTop: 4 }}>{selTime} · {cls.dur} min · Trainer: {cls.trainer}</div>
                </div>
                <a href="#membership" className="btn-primary" style={{ fontSize: '0.78rem', padding: '12px 28px' }}
                  onClick={e => { e.preventDefault(); document.querySelector('#membership')?.scrollIntoView({ behavior: 'smooth' }) }}
                >
                  Book This Class
                </a>
              </motion.div>
            )
          })()}
        </AnimatePresence>
      </div>
    </section>
  )
}
