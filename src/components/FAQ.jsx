import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const FAQS = [
  { q: 'What makes IRON ASCENT different from a regular gym?', a: 'IRON ASCENT is not a gym — it is a structured transformation system. Every member receives a phased protocol designed around their specific physiology, goals, and timeline. Coaching is not optional; it is integrated into every tier. We do not sell access to equipment. We sell guaranteed outcomes.' },
  { q: 'Can complete beginners join IRON ASCENT?', a: 'Absolutely. Our Foundation Protocol was engineered specifically for those starting from zero. We assess every new member and place them in the appropriate phase. Many of our most dramatic transformations began from a standing start.' },
  { q: 'How do I choose the right membership tier?', a: 'If you are starting or on a budget, begin with Initiate. If you want accelerated results with coaching, Elite is our most popular choice. If you want the absolute maximum — unlimited coaching, nutrition, and AI performance tools — Apex delivers that. All tiers include a 7-day free trial.' },
  { q: 'What is included in the nutrition protocol?', a: 'The Apex Nutrition Protocol includes full macro programming, weekly meal planning, supplement guidance, and check-in reviews with our certified nutritionists. It is available as an add-on for Initiate and Elite, and is included at no extra cost in the Apex tier.' },
  { q: 'What are your facility hours?', a: 'Our facilities are open Monday–Friday 5:30AM–11PM, Saturday 6AM–9PM, and Sunday 7AM–7PM. Apex members have 24-hour access to all facilities including recovery suites.' },
  { q: 'Do you offer personal training outside of membership?', a: 'Our coaching model is built into the membership tiers rather than sold separately. This ensures continuity and accountability. Each tier includes a defined coaching frequency — from group coaching in Initiate to daily access in Apex.' },
  { q: 'Is there a free trial or money-back guarantee?', a: 'Every membership includes a 7-day free trial with full access to all tier features. Additionally, if you complete all sessions in your first 90 days, follow the nutrition guidelines, and do not see measurable results — we provide a full refund. No questions.' },
  { q: 'Can I freeze or cancel my membership?', a: 'Monthly memberships can be cancelled anytime with 30 days notice. Annual memberships can be frozen for up to 60 days per year for medical or travel reasons. We believe in earning your commitment every month.' },
]

export default function FAQ() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [open, setOpen] = useState(null)

  return (
    <section className="section-wrap" id="faq" ref={ref} style={{ background: 'var(--deep)' }}>
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <motion.div className="label" style={{ justifyContent: 'center' }} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
            FAQ
          </motion.div>
          <motion.div
            style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16, marginBottom: 4 }}
            initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
          >
            EVERY QUESTION.<br /><span style={{ color: 'var(--blue)' }}>ANSWERED.</span>
          </motion.div>
        </div>

        <motion.div className="faq-list" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.25 }}>
          {FAQS.map((f, i) => (
            <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
              <div className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
                <span className="faq-qtxt">{f.q}</span>
                <span className="faq-icon">+</span>
              </div>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    className="faq-a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {f.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
