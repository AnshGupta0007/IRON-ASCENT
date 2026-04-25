import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', goal: '', message: '' })

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const onSubmit = e => { e.preventDefault(); setSent(true) }

  const hours = [
    { day: 'Monday – Friday', time: '5:30 AM – 11:00 PM' },
    { day: 'Saturday', time: '6:00 AM – 9:00 PM' },
    { day: 'Sunday', time: '7:00 AM – 7:00 PM' },
    { day: 'Apex Members', time: '24 / 7' },
  ]

  return (
    <section className="section-wrap" id="contact" ref={ref}>
      <div className="container">
        <div className="section-num" style={{ top: '-20px', right: '-10px' }}>11</div>
        <motion.div className="label" initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
          Contact
        </motion.div>
        <motion.div
          style={{ fontFamily: 'var(--f-display)', fontSize: 'clamp(2.8rem,5vw,5rem)', lineHeight: 0.92, textTransform: 'uppercase', marginTop: 16, marginBottom: 56, maxWidth: 700 }}
          initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.15 }}
        >
          BEGIN YOUR<br /><span style={{ color: 'var(--blue)' }}>TRANSFORMATION</span>
        </motion.div>

        <motion.div className="contact-grid" initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.25 }}>
          {sent ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', gap: 16, padding: '48px 0' }}>
              <div style={{ fontFamily: 'var(--f-display)', fontSize: '3rem', color: 'var(--blue)', textTransform: 'uppercase', lineHeight: 1 }}>ASCENT<br />INITIATED.</div>
              <p style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.75, maxWidth: 380 }}>Your journey begins now. Our team will contact you within 4 hours to schedule your onboarding assessment and free 7-day trial activation.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="cf-row">
                <div className="cf-group">
                  <label>Full Name</label>
                  <input name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
                </div>
                <div className="cf-group">
                  <label>Email Address</label>
                  <input name="email" type="email" value={form.email} onChange={onChange} placeholder="your@email.com" required />
                </div>
              </div>
              <div className="cf-row">
                <div className="cf-group">
                  <label>Phone Number</label>
                  <input name="phone" value={form.phone} onChange={onChange} placeholder="+1 (555) 000-0000" />
                </div>
                <div className="cf-group">
                  <label>Primary Goal</label>
                  <select name="goal" value={form.goal} onChange={onChange} required>
                    <option value="">Select your goal</option>
                    <option>Build Muscle & Strength</option>
                    <option>Fat Loss & Body Recomposition</option>
                    <option>Athletic Performance</option>
                    <option>Combat & Conditioning</option>
                    <option>Overall Health & Longevity</option>
                  </select>
                </div>
              </div>
              <div className="cf-group">
                <label>Tell Us About Yourself</label>
                <textarea name="message" value={form.message} onChange={onChange} placeholder="Current fitness level, any limitations, what you've tried before, and why IRON ASCENT..." rows={5} />
              </div>
              <button type="submit" className="btn-primary" style={{ display: 'inline-flex', width: 'fit-content' }}>
                Begin Ascent
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 9h12M9 3l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          )}

          <div className="contact-info">
            <div className="cinfo-item">
              <div className="cinfo-icon">📍</div>
              <div>
                <div className="cinfo-label">Flagship Location</div>
                <div className="cinfo-val">2100 Performance Drive, Tower 4<br />New York, NY 10001</div>
              </div>
            </div>
            <div className="cinfo-item">
              <div className="cinfo-icon">📞</div>
              <div>
                <div className="cinfo-label">Direct Line</div>
                <div className="cinfo-val">+1 (212) 555-IRON<br /><span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Mon–Fri, 7AM–9PM EST</span></div>
              </div>
            </div>
            <div className="cinfo-item">
              <div className="cinfo-icon">✉</div>
              <div>
                <div className="cinfo-label">Email</div>
                <div className="cinfo-val">ascend@ironascent.com</div>
              </div>
            </div>
            <div>
              <div className="cinfo-label" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span style={{ width: 28, height: 1, background: 'var(--blue)' }} />
                Hours
              </div>
              <div className="hours-grid">
                {hours.map(h => (
                  <div key={h.day} className="hours-row">
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
