import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const CELLS = [
  { label: 'The Weight Floor', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&h=600&q=80' },
  { label: 'The Metabolic Zone', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&h=600&q=80' },
  { label: 'The Focus Chamber', img: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=800&h=600&q=80' },
  { label: 'Recovery Suite', img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&h=600&q=80' },
  { label: 'Nutrition Lab', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&h=600&q=80' },
  { label: 'The Peak Suite', img: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&w=800&h=600&q=80' },
]

export default function Arena() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section className="section-wrap" id="arena" ref={ref}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', left: '-10px' }}>10</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
              The Arena
            </motion.div>
            <motion.div
              style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16 }}
              initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
            >
              WHERE <span style={{ color: 'var(--blue)' }}>IRON</span><br />IS FORGED
            </motion.div>
          </div>
          <motion.p
            style={{ color: 'var(--muted)', fontSize: '0.9rem', maxWidth: 320, lineHeight: 1.7 }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.25 }}
          >
            8 elite facilities. Each designed with one purpose: to remove every excuse and deliver every result.
          </motion.p>
        </div>

        <motion.div
          className="arena-grid"
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.3 }}
        >
          {CELLS.map((c, i) => (
            <div className="acell" key={i}>
              <img src={c.img} alt={c.label} className="acell-img" loading="lazy" />
              <div className="acell-label">{c.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
