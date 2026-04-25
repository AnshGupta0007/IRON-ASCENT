import { useRef, useState, useMemo } from 'react'
import { motion, useInView } from 'framer-motion'

const CATS = [
  { label: 'Severely Underweight', range: [0, 16], color: '#8B5CF6' },
  { label: 'Underweight', range: [16, 18.5], color: '#00E5FF' },
  { label: 'Normal Weight', range: [18.5, 25], color: '#00D084' },
  { label: 'Overweight', range: [25, 30], color: '#FFB800' },
  { label: 'Obese', range: [30, 100], color: '#FF2D55' },
]

const RECS = {
  'Severely Underweight': 'Your priority is structured nutritional programming and foundational strength work. Our Foundation Protocol combined with our Apex Nutrition Plan will build the caloric surplus and muscle mass your body needs.',
  'Underweight': 'Our Foundation and Power Ignition protocols, paired with a precision nutrition plan, will add functional mass and strength in the right places.',
  'Normal Weight': 'You have an excellent base. The Power Ignition and Metabolic Inferno protocols will sharpen your physique and unlock peak performance levels.',
  'Overweight': 'The Metabolic Inferno protocol combined with our nutrition coaching will recompose your body — burning fat while preserving and building muscle.',
  'Obese': 'We will meet you where you are. Our Foundation Protocol and guided nutrition program are engineered to deliver steady, sustainable, powerful transformation.',
}

function getCategory(bmi) {
  return CATS.find(c => bmi >= c.range[0] && bmi < c.range[1]) || CATS[CATS.length - 1]
}

// Semicircular gauge
function Gauge({ bmi }) {
  const clamped = Math.max(10, Math.min(45, bmi))
  const angle = ((clamped - 10) / 35) * 180
  const cx = 140, cy = 120, r = 100
  const toXY = deg => {
    const rad = (deg - 180) * Math.PI / 180
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }
  const needle = toXY(angle)
  const cat = isNaN(bmi) ? null : getCategory(bmi)
  const segments = [
    { start: 0, end: 18.5, color: '#00E5FF' },
    { start: 18.5, end: 25, color: '#00D084' },
    { start: 25, end: 30, color: '#FFB800' },
    { start: 30, end: 45, color: '#FF2D55' },
  ]
  const arcPath = (s, e, ri) => {
    const a1 = toXY(((s - 10) / 35) * 180)
    const a2 = toXY(((Math.min(e, 45) - 10) / 35) * 180)
    return `M ${a1.x} ${a1.y} A ${ri} ${ri} 0 0 1 ${a2.x} ${a2.y}`
  }

  return (
    <svg className="gauge-svg" viewBox="0 0 280 140">
      <path d="M 40 120 A 100 100 0 0 1 240 120" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="14" strokeLinecap="round" />
      {segments.map(s => (
        <path key={s.start} d={arcPath(s.start, s.end, 100)} fill="none" stroke={s.color} strokeWidth="8" strokeLinecap="round" opacity="0.5" />
      ))}
      {!isNaN(bmi) && (
        <motion.line
          x1={cx} y1={cy}
          x2={needle.x} y2={needle.y}
          stroke={cat?.color || 'white'}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ x2: cx + r, y2: cy }}
          animate={{ x2: needle.x, y2: needle.y }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
      <circle cx={cx} cy={cy} r="5" fill={cat?.color || 'rgba(255,255,255,0.3)'} />
      {['10', '18.5', '25', '30', '45'].map(v => {
        const p = toXY(((parseFloat(v) - 10) / 35) * 180)
        return <text key={v} x={p.x} y={p.y - 8} fill="var(--muted)" fontSize="9" textAnchor="middle">{v}</text>
      })}
    </svg>
  )
}

export default function Calculator() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  const [metric, setMetric] = useState(true)
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [age, setAge] = useState('')

  const bmi = useMemo(() => {
    const h = parseFloat(height), w = parseFloat(weight)
    if (!h || !w) return NaN
    if (metric) return w / ((h / 100) ** 2)
    return (w * 703) / (h ** 2)
  }, [height, weight, metric])

  const cat = !isNaN(bmi) ? getCategory(bmi) : null

  return (
    <section className="section-wrap" id="calculator" ref={ref} style={{ background: 'var(--deep)' }}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', right: '-10px' }}>07</div>
        <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
          Fitness Calculator
        </motion.div>
        <motion.div
          style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16, marginBottom: 48, maxWidth: 700 }}
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
        >
          KNOW YOUR<br /><span style={{ color: 'var(--gold)' }}>STARTING POINT</span>
        </motion.div>

        <motion.div className="calc-wrap" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.25 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36, flexWrap: 'wrap', gap: 16 }}>
            <div style={{ fontFamily: 'var(--f-ui)', fontSize: '0.7rem', letterSpacing: '0.25em', color: 'var(--blue)', textTransform: 'uppercase' }}>BMI BODY MASS CALCULATOR</div>
            <div className="calc-toggle">
              <button className={`calc-tab ${metric ? 'active' : ''}`} onClick={() => { setMetric(true); setHeight(''); setWeight('') }}>Metric</button>
              <button className={`calc-tab ${!metric ? 'active' : ''}`} onClick={() => { setMetric(false); setHeight(''); setWeight('') }}>Imperial</button>
            </div>
          </div>

          <div className="calc-inputs">
            <div className="calc-field">
              <label>Age (years)</label>
              <input type="number" placeholder="28" value={age} onChange={e => setAge(e.target.value)} min="10" max="100" />
            </div>
            <div className="calc-field">
              <label>Height ({metric ? 'cm' : 'inches'})</label>
              <input type="number" placeholder={metric ? '178' : '70'} value={height} onChange={e => setHeight(e.target.value)} />
            </div>
            <div className="calc-field">
              <label>Weight ({metric ? 'kg' : 'lbs'})</label>
              <input type="number" placeholder={metric ? '80' : '176'} value={weight} onChange={e => setWeight(e.target.value)} />
            </div>
          </div>

          <div className="calc-gauge-wrap">
            <div className="calc-gauge">
              <Gauge bmi={bmi} />
            </div>

            <div className="gauge-result">
              <div className="gauge-bmi" style={{ color: cat?.color || 'var(--muted)' }}>
                {isNaN(bmi) ? '—' : bmi.toFixed(1)}
              </div>
              <div className="gauge-cat" style={{ color: cat?.color || 'var(--muted)' }}>
                {cat?.label || 'Enter your measurements above'}
              </div>
              {cat && (
                <p className="gauge-rec">{RECS[cat.label]}</p>
              )}
            </div>
          </div>

          {cat && (
            <div style={{ textAlign: 'center', marginTop: 28 }}>
              <a href="#membership" className="btn-primary"
                onClick={e => { e.preventDefault(); document.querySelector('#membership')?.scrollIntoView({ behavior: 'smooth' }) }}
                style={{ display: 'inline-flex' }}
              >
                Get Your Custom Plan
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 9h12M9 3l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
