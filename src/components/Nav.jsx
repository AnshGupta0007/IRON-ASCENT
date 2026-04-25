import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { LogoMark } from './Loader'

const LINKS = [
  { href: '#philosophy', label: 'Philosophy' },
  { href: '#protocol', label: 'Protocol' },
  { href: '#trainers', label: 'Trainers' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#membership', label: 'Join' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.div className="scroll-progress" style={{ width }} />

      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#" className="nav-logo" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <LogoMark size={30} />
          <div className="nav-wordmark">
            <span className="iron">IRON</span>
            <span className="ascent">ASCENT</span>
          </div>
        </a>

        <ul className="nav-links">
          {LINKS.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={e => { e.preventDefault(); scrollTo(l.href) }}>{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <a href="#membership" className="nav-cta" onClick={e => { e.preventDefault(); scrollTo('#membership') }}>
            <span>Start Free Trial</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <button className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {LINKS.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={e => { e.preventDefault(); scrollTo(l.href) }}
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href="#membership"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: LINKS.length * 0.08 }}
              onClick={e => { e.preventDefault(); scrollTo('#membership') }}
              style={{ color: 'var(--blue)', fontSize: '1.5rem' }}
            >
              Start Free Trial
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
