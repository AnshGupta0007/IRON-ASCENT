import { useState } from 'react'
import { LogoMark } from './Loader'

const LINKS = {
  Program: ['The Protocol', 'Strength Training', 'Metabolic Conditioning', 'Recovery', 'Nutrition'],
  Company: ['About IRON ASCENT', 'Our Coaches', 'Locations', 'Press', 'Careers'],
  Support: ['FAQ', 'Member Portal', 'Book a Class', 'Cancellation Policy', 'Contact'],
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subDone, setSubDone] = useState(false)

  return (
    <footer className="footer">
      <div className="footer-newsletter">
        <h4>The Ascent Report</h4>
        <p>Elite performance insights, protocol updates, and transformation stories — delivered weekly.</p>
        {subDone ? (
          <p style={{ color: 'var(--blue)', fontFamily: 'var(--f-label)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>You're in. The ascent has begun.</p>
        ) : (
          <form className="newsletter-form" onSubmit={e => { e.preventDefault(); setSubDone(true) }}>
            <input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
            <button type="submit">Subscribe</button>
          </form>
        )}
      </div>

      <div className="footer-top">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <LogoMark size={32} />
            <div>
              <div className="fb-logo">IRON <b>ASCENT</b></div>
            </div>
          </div>
          <p className="footer-brand-desc">
            A transformation movement for those who refuse ordinary. Not a gym — an evolution engine.
          </p>
          <div className="footer-socials">
            {['IG', 'TT', 'YT', 'TW', 'IN'].map(s => (
              <a key={s} href="#" className="social-btn">{s}</a>
            ))}
          </div>
        </div>
        {Object.entries(LINKS).map(([cat, items]) => (
          <div className="footer-col" key={cat}>
            <h4>{cat}</h4>
            <ul>
              {items.map(item => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <span>© 2026 IRON ASCENT Inc. All rights reserved.</span>
        <span className="footer-tagline">Discipline Creates Power</span>
        <div className="footer-legal">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  )
}
